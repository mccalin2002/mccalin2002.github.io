import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { publicAPI } from '../api/client';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [companyInfo, setCompanyInfo] = useState(null);

  useEffect(() => {
    publicAPI.getCompanyInfo()
      .then(response => setCompanyInfo(response.data))
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setLoading(true);

    try {
      await publicAPI.sendContactMessage(formData);
      setSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setError('Eroare la trimiterea mesajului. Încercați din nou.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Contactează-ne
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ai întrebări? Suntem aici să te ajutăm. Trimite-ne un mesaj și îți vom răspunde cât mai curând.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-slate-900 rounded-lg border border-slate-800 p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Trimite-ne un mesaj</h2>

            {success && (
              <div className="mb-6 bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded">
                Mesajul tău a fost trimis cu succes! Îți vom răspunde în cel mai scurt timp.
              </div>
            )}

            {error && (
              <div className="mb-6 bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Nume
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-700 rounded-md bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Numele tău"
                  data-testid="contact-name-input"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-700 rounded-md bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  placeholder="email@exemplu.ro"
                  data-testid="contact-email-input"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                  Subiect
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-700 rounded-md bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Care este subiectul?"
                  data-testid="contact-subject-input"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Mesaj
                </label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-700 rounded-md bg-slate-800 text-white placeholder-gray-500 focus:outline-none focus:ring-orange-500 focus:border-orange-500"
                  placeholder="Scrie mesajul tău aici..."
                  data-testid="contact-message-input"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3 px-6 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50"
                data-testid="contact-submit-btn"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    Trimite Mesaj
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div className="bg-slate-900 rounded-lg border border-slate-800 p-8">
              <h2 className="text-2xl font-bold text-white mb-6">Informații de Contact</h2>
              
              {companyInfo && (
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Mail className="h-6 w-6 text-orange-500" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-300">Email</p>
                      <a href={`mailto:${companyInfo.email}`} className="text-white hover:text-orange-500">
                        {companyInfo.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <Phone className="h-6 w-6 text-orange-500" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-300">Telefon</p>
                      <a href={`tel:${companyInfo.phone}`} className="text-white hover:text-orange-500">
                        {companyInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <MapPin className="h-6 w-6 text-orange-500" />
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-medium text-gray-300">Adresă</p>
                      <p className="text-white">{companyInfo.address}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-slate-900 rounded-lg border border-slate-800 p-8">
              <h3 className="text-xl font-bold text-white mb-4">Program de răspuns</h3>
              <p className="text-gray-400">
                Răspundem la toate mesajele în 24-48 de ore în zilele lucrătoare.
              </p>
              <p className="text-gray-400 mt-4">
                Pentru probleme urgente, te rugăm să ne contactezi telefonic.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
