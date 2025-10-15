from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, Body
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.responses import FileResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timezone, timedelta
from pydantic import BaseModel, Field, EmailStr, ConfigDict, validator
from typing import List, Optional, Dict, Any
import os
import logging
from pathlib import Path
import uuid

# PDF generation
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import cm
from reportlab.pdfgen import canvas
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from io import BytesIO

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "your-secret-key-change-in-production-2024")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days
security = HTTPBearer()

# Create the main app without a prefix
app = FastAPI(title="ContractAutoOnline API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Storage paths
STORAGE_DIR = ROOT_DIR / "storage" / "contracts"
STORAGE_DIR.mkdir(parents=True, exist_ok=True)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== MODELS ====================

class UserRole(str):
    USER = "user"
    ADMIN = "admin"

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    password_hash: str
    role: str = UserRole.USER
    credits: int = 0
    google_id: Optional[str] = None
    facebook_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class UserCreate(BaseModel):
    email: EmailStr
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: str
    email: str
    role: str
    credits: int
    created_at: datetime

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# Contract Models
class PersonInfo(BaseModel):
    full_name: str
    county: str
    locality: str
    street: str = ""
    block: str = ""
    staircase: str = ""
    floor: str = ""
    apartment: str = ""
    postal_code: str = ""
    id_type: str  # BI/CI/CIP/Pașaport
    id_series: str
    id_number: str
    cnp_cif: str
    phone: str = ""
    email: str = ""

class VehicleInfo(BaseModel):
    marca: str
    tip: str
    vin: str  # număr identificare
    serie_motor: str
    capacitate_cilindrica: str  # cm³
    greutate_maxima: str = ""  # tone, pentru remorci
    numar_inmatriculare: str
    data_expirare_itp: str
    numar_civ: str
    an_fabricatie: str
    norma_euro: str
    data_dobandire: str

class ContractCreate(BaseModel):
    seller: PersonInfo
    buyer: PersonInfo
    vehicle: VehicleInfo
    price_digits: str
    price_letters: str
    contract_location: str
    has_annexes: bool = False

class Contract(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    seller: Dict[str, Any]
    buyer: Dict[str, Any]
    vehicle: Dict[str, Any]
    price_digits: str
    price_letters: str
    contract_location: str
    contract_date: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    has_annexes: bool = False
    pdf_filename: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContractResponse(BaseModel):
    id: str
    seller: Dict[str, Any]
    buyer: Dict[str, Any]
    vehicle: Dict[str, Any]
    price_digits: str
    contract_date: datetime
    created_at: datetime
    pdf_filename: Optional[str]

# Package Models
class Package(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    contracts_count: int
    price: float
    discount_percent: float = 0

class PackageResponse(BaseModel):
    id: str
    name: str
    contracts_count: int
    price: float
    discount_percent: float
    price_per_contract: float

# Transaction Models
class Transaction(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    package_id: str
    amount: float
    status: str  # pending, completed, failed
    stripe_payment_id: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Admin Settings
class CompanyInfo(BaseModel):
    name: str = "Contract Auto Online SRL"
    cui: str = "RO12345678"
    address: str = "Bucuresti, Romania"
    phone: str = "+40 123 456 789"
    email: str = "contractautoonline@gmail.com"
    bank_account: str = "RO49 AAAA 1B31 0075 9384 0000"
    bank_name: str = "Banca Comerciala Romana"

class AdminSettings(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = "admin_settings"
    maintenance_mode: bool = False
    company_info: CompanyInfo = Field(default_factory=CompanyInfo)
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AdminSettingsUpdate(BaseModel):
    maintenance_mode: Optional[bool] = None
    company_info: Optional[CompanyInfo] = None

# Contact Message
class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

# ==================== AUTH HELPERS ====================

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=15)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    
    user_doc = await db.users.find_one({"id": user_id}, {"_id": 0})
    if user_doc is None:
        raise credentials_exception
    
    return User(**user_doc)

async def get_admin_user(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != UserRole.ADMIN:
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

# ==================== PDF GENERATION ====================

def generate_contract_pdf(contract_data: Dict[str, Any], filename: str) -> str:
    """Generate PDF from contract data"""
    
    html_template = """
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <style>
            @page {
                size: A4;
                margin: 2cm;
            }
            body {
                font-family: 'DejaVu Sans', Arial, sans-serif;
                font-size: 11pt;
                line-height: 1.4;
            }
            .header {
                text-align: center;
                font-weight: bold;
                margin-bottom: 20px;
            }
            .section {
                margin-bottom: 15px;
            }
            .section-title {
                font-weight: bold;
                text-decoration: underline;
                margin-bottom: 10px;
            }
            .field {
                margin-bottom: 5px;
            }
            .field-label {
                font-weight: bold;
            }
            table {
                width: 100%;
                border-collapse: collapse;
                margin: 10px 0;
            }
            td {
                padding: 5px;
                vertical-align: top;
            }
            .signature-section {
                margin-top: 40px;
                display: flex;
                justify-content: space-between;
            }
            .signature-box {
                width: 45%;
                text-align: center;
            }
        </style>
    </head>
    <body>
        <div class="header">
            <h2>CONTRACT DE ÎNSTRĂINARE-DOBÂNDIRE</h2>
            <h3>A UNUI MIJLOC DE TRANSPORT</h3>
            <p>Nr. ______ / {{ contract_date }}</p>
        </div>

        <div class="section">
            <div class="section-title">(1) PERSOANA CARE ÎNSTRĂINEAZĂ (VÂNZĂTOR)</div>
            <table>
                <tr>
                    <td><span class="field-label">Nume complet:</span> {{ seller.full_name }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Județ:</span> {{ seller.county }}</td>
                    <td><span class="field-label">Localitate:</span> {{ seller.locality }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Strada:</span> {{ seller.street }}</td>
                    <td><span class="field-label">Bloc:</span> {{ seller.block }} <span class="field-label">Scara:</span> {{ seller.staircase }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Etaj:</span> {{ seller.floor }} <span class="field-label">Ap:</span> {{ seller.apartment }}</td>
                    <td><span class="field-label">Cod poștal:</span> {{ seller.postal_code }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Act identitate:</span> {{ seller.id_type }} seria {{ seller.id_series }} nr. {{ seller.id_number }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">CNP/CIF:</span> {{ seller.cnp_cif }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Telefon:</span> {{ seller.phone }}</td>
                    <td><span class="field-label">Email:</span> {{ seller.email }}</td>
                </tr>
            </table>
        </div>

        <div class="section">
            <div class="section-title">(2) PERSOANA CARE DOBÂNDEȘTE (CUMPĂRĂTOR)</div>
            <table>
                <tr>
                    <td><span class="field-label">Nume complet:</span> {{ buyer.full_name }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Județ:</span> {{ buyer.county }}</td>
                    <td><span class="field-label">Localitate:</span> {{ buyer.locality }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Strada:</span> {{ buyer.street }}</td>
                    <td><span class="field-label">Bloc:</span> {{ buyer.block }} <span class="field-label">Scara:</span> {{ buyer.staircase }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Etaj:</span> {{ buyer.floor }} <span class="field-label">Ap:</span> {{ buyer.apartment }}</td>
                    <td><span class="field-label">Cod poștal:</span> {{ buyer.postal_code }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Act identitate:</span> {{ buyer.id_type }} seria {{ buyer.id_series }} nr. {{ buyer.id_number }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">CNP/CIF:</span> {{ buyer.cnp_cif }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Telefon:</span> {{ buyer.phone }}</td>
                    <td><span class="field-label">Email:</span> {{ buyer.email }}</td>
                </tr>
            </table>
        </div>

        <div class="section">
            <div class="section-title">(3) OBIECTUL CONTRACTULUI - MIJLOCUL DE TRANSPORT</div>
            <table>
                <tr>
                    <td><span class="field-label">Marca:</span> {{ vehicle.marca }}</td>
                    <td><span class="field-label">Tip:</span> {{ vehicle.tip }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Număr identificare (VIN):</span> {{ vehicle.vin }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Serie motor:</span> {{ vehicle.serie_motor }}</td>
                    <td><span class="field-label">Capacitate cilindrică:</span> {{ vehicle.capacitate_cilindrica }} cm³</td>
                </tr>
                <tr>
                    <td><span class="field-label">Număr înmatriculare:</span> {{ vehicle.numar_inmatriculare }}</td>
                    <td><span class="field-label">An fabricație:</span> {{ vehicle.an_fabricatie }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Data expirare ITP:</span> {{ vehicle.data_expirare_itp }}</td>
                    <td><span class="field-label">Norma Euro:</span> {{ vehicle.norma_euro }}</td>
                </tr>
                <tr>
                    <td><span class="field-label">Număr CIV:</span> {{ vehicle.numar_civ }}</td>
                    <td><span class="field-label">Data dobândire:</span> {{ vehicle.data_dobandire }}</td>
                </tr>
            </table>
        </div>

        <div class="section">
            <div class="section-title">(4) PREȚUL</div>
            <p><span class="field-label">În cifre:</span> {{ price_digits }} LEI</p>
            <p><span class="field-label">În litere:</span> {{ price_letters }}</p>
        </div>

        <div class="section">
            <div class="section-title">(5) DECLARAȚII</div>
            <p>Subsemnații declarăm pe propria răspundere că:</p>
            <ul>
                <li>Vânzătorul este proprietarul legal al vehiculului și acesta este liber de orice sarcini;</li>
                <li>Vehiculul a fost predat împreună cu cheile și documentele de identitate;</li>
                <li>Prețul a fost achitat integral;</li>
                <li>Cumpărătorul se obligă să transcrie vehiculul pe numele său în termen de 30 de zile de la data prezentului contract;</li>
                <li>Declarațiile sunt date sub sancțiunea legii penale privind falsul în declarații.</li>
            </ul>
        </div>

        <div class="signature-section">
            <div class="signature-box">
                <p><strong>VÂNZĂTOR</strong></p>
                <p>{{ seller.full_name }}</p>
                <br><br>
                <p>___________________</p>
                <p>Semnătură</p>
            </div>
            <div class="signature-box">
                <p><strong>CUMPĂRĂTOR</strong></p>
                <p>{{ buyer.full_name }}</p>
                <br><br>
                <p>___________________</p>
                <p>Semnătură</p>
            </div>
        </div>

        <div style="margin-top: 30px; text-align: center; font-size: 9pt;">
            <p><strong>Întocmit la:</strong> {{ contract_location }} | <strong>Data:</strong> {{ contract_date }}</p>
        </div>
    </body>
    </html>
    """
    
    template = Template(html_template)
    html_content = template.render(**contract_data)
    
    pdf_path = STORAGE_DIR / filename
    HTML(string=html_content).write_pdf(pdf_path)
    
    return str(pdf_path)

# ==================== STARTUP ====================

@app.on_event("startup")
async def startup_event():
    """Initialize database with default data"""
    # Create default admin user if not exists
    admin_user = await db.users.find_one({"email": "admin@contractautoonline.ro"})
    if not admin_user:
        admin = User(
            email="admin@contractautoonline.ro",
            password_hash=get_password_hash("admin123"),
            role=UserRole.ADMIN,
            credits=999999
        )
        await db.users.insert_one(admin.model_dump())
        logger.info("Default admin user created: admin@contractautoonline.ro / admin123")
    
    # Create default packages
    packages_exist = await db.packages.count_documents({})
    if packages_exist == 0:
        default_packages = [
            Package(id="pkg_individual", name="Individual", contracts_count=1, price=20.0, discount_percent=0),
            Package(id="pkg_5", name="Pachet 5", contracts_count=5, price=80.0, discount_percent=20),
            Package(id="pkg_10", name="Pachet 10", contracts_count=10, price=150.0, discount_percent=25),
        ]
        for pkg in default_packages:
            await db.packages.insert_one(pkg.model_dump())
        logger.info("Default packages created")
    
    # Create default admin settings
    settings_exist = await db.admin_settings.find_one({"id": "admin_settings"})
    if not settings_exist:
        default_settings = AdminSettings()
        await db.admin_settings.insert_one(default_settings.model_dump())
        logger.info("Default admin settings created")

# ==================== AUTH ROUTES ====================

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    user = User(
        email=user_data.email,
        password_hash=get_password_hash(user_data.password),
        role=UserRole.USER,
        credits=0
    )
    
    await db.users.insert_one(user.model_dump())
    
    # Create token
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return TokenResponse(
        access_token=access_token,
        user=UserResponse(**user.model_dump())
    )

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    user_doc = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    user = User(**user_doc)
    
    if not verify_password(credentials.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Check maintenance mode (allow admin)
    settings = await db.admin_settings.find_one({"id": "admin_settings"}, {"_id": 0})
    if settings and settings.get("maintenance_mode") and user.role != UserRole.ADMIN:
        raise HTTPException(status_code=503, detail="Site is under maintenance")
    
    access_token = create_access_token(
        data={"sub": user.id},
        expires_delta=timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    )
    
    return TokenResponse(
        access_token=access_token,
        user=UserResponse(**user.model_dump())
    )

@api_router.get("/auth/me", response_model=UserResponse)
async def get_me(current_user: User = Depends(get_current_user)):
    return UserResponse(**current_user.model_dump())

# Social Auth (Mockup endpoints)
@api_router.post("/auth/google")
async def google_auth(token: str = Body(..., embed=True)):
    """Mockup endpoint for Google OAuth - requires actual implementation with Google OAuth library"""
    raise HTTPException(status_code=501, detail="Google OAuth not yet configured. Please add GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET to .env")

@api_router.post("/auth/facebook")
async def facebook_auth(token: str = Body(..., embed=True)):
    """Mockup endpoint for Facebook OAuth - requires actual implementation"""
    raise HTTPException(status_code=501, detail="Facebook OAuth not yet configured. Please add FACEBOOK_APP_ID and FACEBOOK_APP_SECRET to .env")

# ==================== CONTRACT ROUTES ====================

@api_router.post("/contracts/create", response_model=ContractResponse)
async def create_contract(contract_data: ContractCreate, current_user: User = Depends(get_current_user)):
    # Check if user has credits
    if current_user.credits < 1:
        raise HTTPException(status_code=402, detail="Insufficient credits. Please purchase a package.")
    
    # Create contract
    contract = Contract(
        user_id=current_user.id,
        seller=contract_data.seller.model_dump(),
        buyer=contract_data.buyer.model_dump(),
        vehicle=contract_data.vehicle.model_dump(),
        price_digits=contract_data.price_digits,
        price_letters=contract_data.price_letters,
        contract_location=contract_data.contract_location,
        has_annexes=contract_data.has_annexes
    )
    
    # Generate PDF
    pdf_filename = f"contract_{contract.id}.pdf"
    contract.pdf_filename = pdf_filename
    
    pdf_data = {
        "seller": contract.seller,
        "buyer": contract.buyer,
        "vehicle": contract.vehicle,
        "price_digits": contract.price_digits,
        "price_letters": contract.price_letters,
        "contract_location": contract.contract_location,
        "contract_date": contract.contract_date.strftime("%d.%m.%Y")
    }
    
    generate_contract_pdf(pdf_data, pdf_filename)
    
    # Save contract to DB
    await db.contracts.insert_one(contract.model_dump())
    
    # Deduct credit
    await db.users.update_one(
        {"id": current_user.id},
        {"$inc": {"credits": -1}}
    )
    
    return ContractResponse(**contract.model_dump())

@api_router.get("/contracts/list", response_model=List[ContractResponse])
async def list_contracts(current_user: User = Depends(get_current_user)):
    contracts = await db.contracts.find(
        {"user_id": current_user.id},
        {"_id": 0}
    ).sort("created_at", -1).to_list(1000)
    
    return [ContractResponse(**c) for c in contracts]

@api_router.get("/contracts/{contract_id}", response_model=ContractResponse)
async def get_contract(contract_id: str, current_user: User = Depends(get_current_user)):
    contract = await db.contracts.find_one(
        {"id": contract_id, "user_id": current_user.id},
        {"_id": 0}
    )
    
    if not contract:
        raise HTTPException(status_code=404, detail="Contract not found")
    
    return ContractResponse(**contract)

@api_router.get("/contracts/{contract_id}/download")
async def download_contract(contract_id: str, current_user: User = Depends(get_current_user)):
    contract = await db.contracts.find_one(
        {"id": contract_id, "user_id": current_user.id},
        {"_id": 0}
    )
    
    if not contract:
        raise HTTPException(status_code=404, detail="Contract not found")
    
    pdf_path = STORAGE_DIR / contract["pdf_filename"]
    if not pdf_path.exists():
        raise HTTPException(status_code=404, detail="PDF file not found")
    
    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename=f"contract_{contract_id}.pdf"
    )

# ==================== PACKAGE ROUTES ====================

@api_router.get("/packages/list", response_model=List[PackageResponse])
async def list_packages():
    packages = await db.packages.find({}, {"_id": 0}).to_list(100)
    
    result = []
    for pkg in packages:
        price_per_contract = pkg["price"] / pkg["contracts_count"]
        result.append(PackageResponse(
            **pkg,
            price_per_contract=round(price_per_contract, 2)
        ))
    
    return result

@api_router.post("/packages/purchase")
async def purchase_package(
    package_id: str = Body(..., embed=True),
    current_user: User = Depends(get_current_user)
):
    """Mockup endpoint for package purchase - requires Stripe integration"""
    
    package = await db.packages.find_one({"id": package_id}, {"_id": 0})
    if not package:
        raise HTTPException(status_code=404, detail="Package not found")
    
    # This is a mockup - in production, integrate with Stripe
    # For now, just add credits (for testing)
    
    # Create transaction
    transaction = Transaction(
        user_id=current_user.id,
        package_id=package_id,
        amount=package["price"],
        status="completed",  # In production: "pending" until Stripe confirms
        stripe_payment_id="mockup_payment_id"
    )
    
    await db.transactions.insert_one(transaction.model_dump())
    
    # Add credits to user
    await db.users.update_one(
        {"id": current_user.id},
        {"$inc": {"credits": package["contracts_count"]}}
    )
    
    return {
        "success": True,
        "message": f"Successfully purchased {package['name']}",
        "credits_added": package["contracts_count"],
        "note": "Stripe integration not yet configured. Credits added for testing."
    }

# ==================== ADMIN ROUTES ====================

@api_router.get("/admin/settings", response_model=AdminSettings)
async def get_admin_settings(current_user: User = Depends(get_admin_user)):
    settings = await db.admin_settings.find_one({"id": "admin_settings"}, {"_id": 0})
    if not settings:
        settings = AdminSettings().model_dump()
        await db.admin_settings.insert_one(settings)
    
    return AdminSettings(**settings)

@api_router.put("/admin/settings")
async def update_admin_settings(
    settings_update: AdminSettingsUpdate,
    current_user: User = Depends(get_admin_user)
):
    update_data = {}
    
    if settings_update.maintenance_mode is not None:
        update_data["maintenance_mode"] = settings_update.maintenance_mode
    
    if settings_update.company_info is not None:
        update_data["company_info"] = settings_update.company_info.model_dump()
    
    if update_data:
        update_data["updated_at"] = datetime.now(timezone.utc)
        await db.admin_settings.update_one(
            {"id": "admin_settings"},
            {"$set": update_data}
        )
    
    return {"success": True, "message": "Settings updated"}

@api_router.get("/admin/stats")
async def get_admin_stats(current_user: User = Depends(get_admin_user)):
    total_users = await db.users.count_documents({})
    total_contracts = await db.contracts.count_documents({})
    total_transactions = await db.transactions.count_documents({"status": "completed"})
    
    # Calculate revenue
    transactions = await db.transactions.find({"status": "completed"}, {"_id": 0}).to_list(10000)
    total_revenue = sum(t["amount"] for t in transactions)
    
    return {
        "total_users": total_users,
        "total_contracts": total_contracts,
        "total_transactions": total_transactions,
        "total_revenue": total_revenue
    }

@api_router.get("/admin/users")
async def list_all_users(current_user: User = Depends(get_admin_user)):
    users = await db.users.find({}, {"_id": 0, "password_hash": 0}).sort("created_at", -1).to_list(1000)
    return users

@api_router.get("/admin/contracts")
async def list_all_contracts(current_user: User = Depends(get_admin_user)):
    contracts = await db.contracts.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return contracts

@api_router.put("/admin/packages/{package_id}")
async def update_package(
    package_id: str,
    price: float = Body(...),
    current_user: User = Depends(get_admin_user)
):
    result = await db.packages.update_one(
        {"id": package_id},
        {"$set": {"price": price}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Package not found")
    
    return {"success": True, "message": "Package updated"}

# ==================== PUBLIC ROUTES ====================

@api_router.get("/")
async def root():
    return {"message": "ContractAutoOnline API", "status": "online"}

@api_router.get("/public/company-info")
async def get_company_info():
    """Public endpoint to get company information"""
    settings = await db.admin_settings.find_one({"id": "admin_settings"}, {"_id": 0})
    if settings and "company_info" in settings:
        return settings["company_info"]
    
    return CompanyInfo().model_dump()

@api_router.get("/public/maintenance-status")
async def get_maintenance_status():
    """Check if site is in maintenance mode"""
    settings = await db.admin_settings.find_one({"id": "admin_settings"}, {"_id": 0})
    return {
        "maintenance_mode": settings.get("maintenance_mode", False) if settings else False
    }

@api_router.post("/contact/send")
async def send_contact_message(message_data: ContactMessage):
    """Send contact form message to admin email"""
    
    # Save to database
    message_doc = {
        "id": str(uuid.uuid4()),
        **message_data.model_dump(),
        "created_at": datetime.now(timezone.utc)
    }
    await db.contact_messages.insert_one(message_doc)
    
    # In production, send actual email here
    # For now, just log it
    logger.info(f"Contact message received from {message_data.email}: {message_data.subject}")
    
    return {
        "success": True,
        "message": "Mesajul dumneavoastră a fost trimis cu succes. Vă vom răspunde în cel mai scurt timp."
    }

# ==================== INCLUDE ROUTER & MIDDLEWARE ====================

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
