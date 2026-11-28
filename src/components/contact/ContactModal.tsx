import React, { useState } from 'react';
import { X, Send, Mail, Check } from 'lucide-react';
import { Instagram } from '../common/Icons';
import { useLanguage } from '../../context/LanguageContext';
import { profileData } from '../../data/profile';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${profileData.socials.email}?subject=${encodeURIComponent(
      subject || 'Collaboration Inquiry'
    )}&body=${encodeURIComponent(
      `Hi Yudha,\n\nName: ${name}\n\nMessage:\n${message}\n`
    )}`;
    window.location.href = mailtoUrl;
    onClose();
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(profileData.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-lg rounded-2xl bg-[#0D1220] border border-white/[0.12] p-6 shadow-2xl text-left"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-5 space-y-1">
          <h3 className="text-xl font-bold text-white">
            {t('Send a Message', 'Kirim Pesan')}
          </h3>
          <p className="text-xs text-slate-400 text-justify">
            {t(
              'Launches your email client with pre-filled details to ensure direct delivery.',
              'Membuka aplikasi email Anda dengan format siap kirim langsung ke email saya.'
            )}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block text-slate-300 font-mono mb-1">
              {t('Your Name', 'Nama Anda')}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alex Johnson"
              className="w-full px-3 py-2 rounded-lg bg-[#141B2D] border border-white/[0.1] text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-mono mb-1">
              {t('Subject', 'Subjek')}
            </label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Project Inquiry / Collaboration"
              className="w-full px-3 py-2 rounded-lg bg-[#141B2D] border border-white/[0.1] text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 font-mono mb-1">
              {t('Message', 'Pesan')}
            </label>
            <textarea
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className="w-full px-3 py-2 rounded-lg bg-[#141B2D] border border-white/[0.1] text-white focus:outline-none focus:border-purple-500 resize-none"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 text-xs font-mono"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Mail className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Email'}</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-glow"
            >
              <span>{t('Open Email Client', 'Buka Email Client')}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="pt-3 border-t border-white/[0.06] text-center">
            <a
              href={profileData.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-pink-300 transition-colors text-xs font-mono"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
              <span>{t('Or reach out via Instagram DM', 'Atau hubungi lewat DM Instagram')}</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
