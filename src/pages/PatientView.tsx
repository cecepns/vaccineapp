import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import axios from 'axios';
import {
  CheckSquare,
  Globe,
  Shield,
  Lock,
  Check,
  Keyboard,
  QrCode,
  ArrowDown,
  Search,
  Info,
  LifeBuoy,
  Stethoscope,
  Building2,
  Link2,
  MapPin,
  Mail,
  User,
  Menu,
  X,
  ArrowLeft,
} from 'lucide-react';
import { format, isValid } from 'date-fns';
import { id as idLocale } from 'date-fns/locale';
import LoadingSpinner from '../components/LoadingSpinner';
import kemenkesLogo from '../assets/kemenkes.png';
import headerLogoPdf from '../assets/header-logo-pdf.png';
import type { Patient } from '../types/patient';
import {
  formatIcvCode,
  decodeIcvToken,
  getPatientDetailPath,
  getPatientDetailUrl,
} from '../utils/formatIcvCode';

const DOCUMENT_TYPES = [
  '--Pilih--',
  'ICV',
  'ICV Haji',
  'PHQC',
  'Izin Karantina COP',
  'Buku Kesehatan Kapal',
  'Sertifikat Sanitasi Kapal (SSCEC, SSCC)',
  'Pengujian Kesehatan',
  'Pengawasan Obat-obatan dan Alkes Kapal',
  'Pengawasan Kualitas Air',
  'Sertifikat Laik Terbang',
  'Higienis Jasa Boga',
  'Sertifikat Sanitasi Kapal Sailing Permit',
  'Izin Lalu Lintas Jenazah',
  'Izin Lalu Lintas Orang Sakit',
  'Health Certificate',
  'Kontraindikasi',
];

const formatCertDate = (dateStr?: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (!isValid(date)) return '';
  return format(date, 'do MMMM yyyy');
};

const PatientView = () => {
  const { slug: paramSlug } = useParams<{ slug: string }>();
  const [searchParams] = useSearchParams();
  const tokenParam = searchParams.get('t');
  const slug = paramSlug || (tokenParam ? decodeIcvToken(tokenParam) : '');
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lang, setLang] = useState<'id' | 'en'>('id');
  const [docType, setDocType] = useState('ICV');
  const [docNumber, setDocNumber] = useState(slug || '');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [verifiedAt] = useState(() => new Date());

  const qrUrl = slug ? getPatientDetailUrl(slug) : window.location.href;
  const hostname = window.location.hostname || 'sinkarkes.kemkes.go.id';
  const origin = window.location.origin || 'https://sinkarkes.kemkes.go.id';

  useEffect(() => {
    setDocNumber(slug || '');
    const fetchPatient = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get(
          `https://api.kingcreativestudio.my.id/api/patients/${slug}`
        );
        setPatient(response.data);
        setDocNumber(formatIcvCode(response.data.slug, response.data.vaccine_date));
      } catch (err) {
        console.error('Error fetching patient:', err);
        setPatient(null);
        setError('Patient record not found');
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPatient();
    } else {
      setLoading(false);
    }
  }, [slug]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = docNumber.trim();
    if (trimmed && trimmed !== slug) {
      navigate(getPatientDetailPath(trimmed));
    }
  };

  const scrollToForm = () => {
    const el = document.getElementById('form-pencarian');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const verifiedTimestamp =
    lang === 'id'
      ? format(verifiedAt, "d MMMM yyyy 'pukul' HH.mm.ss", { locale: idLocale })
      : format(verifiedAt, "d MMMM yyyy 'at' HH:mm:ss");

  const manufacturerBatch =
    patient?.vaccine_batch_number || patient?.manufacture_brand_batch || '';

  const hasSecondRowData = Boolean(
    patient?.disease_targeted ||
      patient?.disease_date ||
      patient?.manufacture_brand_batch ||
      patient?.next_booster_date ||
      patient?.official_stamp_signature
  );

  const navItems = [
    'Pelayanan',
    'IHR',
    'Berita',
    'Peraturan',
    'Profil Balai Karkes',
    'Visi Misi',
    'Faskes',
  ];

  return (
    <div
      className="min-h-screen flex flex-col bg-white text-[#333333]"
      style={{ fontFamily: "'Open Sans', sans-serif" }}
    >
      {/* Top SINKARKES Header */}
      <header className="bg-white border-b border-[#e5e9ec] sticky top-0 z-30 shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
        <div className="max-w-[1170px] mx-auto px-4">
          <div className="flex items-center justify-between py-3 gap-4">
            {/* Brand Lockup */}
            <div className="flex items-center">
              <div className="flex items-center gap-1.5">
                <img
                  src={kemenkesLogo}
                  alt="Kemenkes"
                  className="h-[30px] w-auto object-contain"
                />
                <span className="text-[17px] font-bold tracking-tight text-[#16a098]">
                  Kemenkes
                </span>
              </div>
              <div className="w-px h-[38px] bg-[#d5dde2] mx-3" />
              <div className="flex flex-col leading-tight">
                <span className="text-[20px] font-extrabold tracking-[0.5px] text-[#2b3640]">
                  SINKARKES
                </span>
                <span className="hidden xl:block text-[11px] font-semibold text-[#40ada6]">
                  Sistem Informasi Kekarantinaan Kesehatan
                </span>
              </div>
            </div>

            {/* Desktop Search + Nav */}
            <div className="hidden lg:flex flex-col items-end gap-2">
              <div className="flex items-center border border-[#d5dde2] rounded overflow-hidden">
                <input
                  type="text"
                  placeholder="Search..."
                  className="px-2.5 py-1 text-xs text-[#333] focus:outline-none w-44"
                />
                <button
                  type="button"
                  aria-label="Search"
                  className="px-2.5 py-1 bg-[#f7f9fa] text-[#666] hover:text-[#0b3d7a] border-l border-[#d5dde2]"
                >
                  <Search className="h-3.5 w-3.5" />
                </button>
              </div>
              <nav className="flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.2px]">
                {navItems.map((item) => (
                  <a
                    key={item}
                    href="#cek-dokumen"
                    onClick={(e) => e.preventDefault()}
                    className={`px-2.5 py-1.5 rounded transition-colors ${
                      item === 'Pelayanan'
                        ? 'bg-[#40ada6] text-white'
                        : 'text-[#40ada6] hover:bg-[#40ada6] hover:text-white'
                    }`}
                  >
                    {item}
                  </a>
                ))}
                <Link
                  to="/login"
                  className="px-2.5 py-1.5 rounded text-[#40ada6] hover:bg-[#40ada6] hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  <User className="h-3.5 w-3.5" />
                  Login
                </Link>
              </nav>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 rounded bg-[#40ada6] text-white"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Mobile Nav Drawer */}
          {mobileMenuOpen && (
            <nav className="lg:hidden pb-3 border-t border-[#e5e9ec] pt-2 flex flex-col gap-1 text-[13px] font-semibold">
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#cek-dokumen"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                  }}
                  className="px-3 py-1.5 rounded text-[#2b3640] hover:bg-[#e6f6f4] hover:text-[#23877f]"
                >
                  {item}
                </a>
              ))}
              <Link
                to="/login"
                className="px-3 py-1.5 rounded text-[#40ada6] inline-flex items-center gap-1.5"
              >
                <User className="h-4 w-4" />
                Login
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main id="cek-dokumen" className="flex-grow max-w-[1140px] w-full mx-auto px-4 py-8">
        {/* Page Header Row: Cek Dokumen + Language Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 pb-4 mb-5 border-b border-[#e5e9ec]">
          <h1 className="text-[28px] font-bold text-[#0b3d7a] m-0 flex items-center gap-2.5">
            <CheckSquare className="h-7 w-7 text-[#0b3d7a]" />
            {lang === 'id' ? 'Cek Dokumen' : 'Document Verification'}
          </h1>

          <div className="flex flex-col sm:items-end">
            <div className="inline-flex items-center border border-[#0b5ed7] rounded-full p-0.5 bg-white">
              <button
                type="button"
                onClick={() => setLang('id')}
                className={`px-3.5 py-1 text-[13px] font-bold tracking-[0.5px] rounded-full transition-colors ${
                  lang === 'id'
                    ? 'bg-[#0b5ed7] text-white'
                    : 'bg-transparent text-[#0b5ed7] hover:bg-[#eef5ff]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-3.5 py-1 text-[13px] font-bold tracking-[0.5px] rounded-full transition-colors ${
                  lang === 'en'
                    ? 'bg-[#0b5ed7] text-white'
                    : 'bg-transparent text-[#0b5ed7] hover:bg-[#eef5ff]'
                }`}
              >
                EN
              </button>
            </div>
            <div className="mt-1 text-[11px] italic text-[#6c757d] flex items-center gap-1">
              <Globe className="h-3 w-3" />
              <span>
                {lang === 'id' ? 'Tersedia dalam 2 bahasa' : 'Available in 2 languages'}
              </span>
            </div>
          </div>
        </div>

        {/* Intro Section */}
        <section className="mb-5">
          <h3 className="text-[18px] font-bold text-[#2b3640] mb-2">
            {lang === 'id' ? 'Apa Itu Cek Nomor Dokumen?' : 'What Is Document Number Check?'}
          </h3>
          <p className="text-[14px] leading-relaxed text-[#444]">
            {lang === 'id'
              ? 'Cek nomor dokumen adalah sebuah fitur yang kami sediakan untuk memastikan keaslian dokumen atau sertifikat yang dikeluarkan dan telah terdaftar pada database sertifikat nasional Balai Kekarantinaan Kesehatan Republik Indonesia.'
              : 'Document number verification is a feature provided to ensure the authenticity of documents or certificates issued and registered in the national certificate database of the Health Quarantine Center of the Republic of Indonesia.'}
          </p>
        </section>

        {/* Official Notice Banner */}
        <div className="bg-[#eef5ff] border border-[#c8ddf8] border-l-[4px] border-l-[#0b5ed7] rounded-md p-4 mb-4 flex items-start gap-3">
          <Shield className="h-6 w-6 text-[#0b5ed7] shrink-0 mt-0.5" />
          <div className="text-[13.5px] leading-relaxed text-[#2b3640]">
            <h4 className="text-[15px] font-bold text-[#0b3d7a] mb-1">
              {lang === 'id' ? 'Pemberitahuan Resmi' : 'Official Notice'}
            </h4>
            <p className="mb-1">
              {lang === 'id' ? (
                <>
                  Dokumen dan sertifikat yang <strong>asli</strong> hanya diterbitkan dan dapat
                  diverifikasi melalui website resmi{' '}
                  <strong className="text-[#0b5ed7]">{origin}</strong> milik Kementerian
                  Kesehatan Republik Indonesia.
                </>
              ) : (
                <>
                  <strong>Authentic</strong> documents and certificates are only issued and
                  verified through the official website{' '}
                  <strong className="text-[#0b5ed7]">{origin}</strong> of the Ministry of Health
                  of the Republic of Indonesia.
                </>
              )}
            </p>
            <p className="m-0">
              {lang === 'id' ? (
                <>
                  Hasil pengecekan dari website lain{' '}
                  <strong>tidak dapat dijadikan bukti keaslian dokumen</strong>.
                </>
              ) : (
                <>
                  Verification results from other websites{' '}
                  <strong>cannot be used as proof of document authenticity</strong>.
                </>
              )}
            </p>
          </div>
        </div>

        {/* HTTPS Verification Banner */}
        <div className="bg-[#e8f6ec] border border-[#9fd6ae] text-[#1e6b34] rounded-md px-4 py-3 mb-5 font-semibold text-[13.5px] flex items-center gap-2">
          <Lock className="h-4 w-4 shrink-0" />
          <span>
            {lang === 'id' ? (
              <>
                Anda sedang mengakses website resmi <u className="font-bold">{hostname}</u>{' '}
                (koneksi aman HTTPS).
              </>
            ) : (
              <>
                You are accessing the official website <u className="font-bold">{hostname}</u>{' '}
                (secure HTTPS connection).
              </>
            )}
          </span>
        </div>

        {/* Anti-Phishing Section */}
        <section className="mb-6">
          <h3 className="text-[18px] font-bold text-[#2b3640] mb-2.5">
            {lang === 'id' ? 'Waspada Website Tiruan' : 'Beware of Imitation Websites'}
          </h3>
          <ul className="space-y-2 text-[13.5px] leading-relaxed text-[#444]">
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-[#1e6b34] shrink-0 mt-1" />
              <span>
                {lang === 'id' ? (
                  <>
                    Pastikan alamat di browser <strong>persis</strong>{' '}
                    <code className="bg-gray-100 px-1 py-0.5 rounded text-[12.5px]">
                      {hostname}
                    </code>{' '}
                    — bukan situs tiruan dengan domain lain seperti <em>.com</em>, <em>.net</em>,{' '}
                    <em>.site</em>, atau ejaan mirip.
                  </>
                ) : (
                  <>
                    Ensure the browser address is <strong>exact</strong>{' '}
                    <code className="bg-gray-100 px-1 py-0.5 rounded text-[12.5px]">
                      {hostname}
                    </code>{' '}
                    — not an imitation site with similar spelling.
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-[#1e6b34] shrink-0 mt-1" />
              <span>
                {lang === 'id'
                  ? 'Domain resmi pemerintah hanya dapat dimiliki oleh instansi pemerintah Republik Indonesia.'
                  : 'Official government domains can only be owned by Indonesian government agencies.'}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-[#1e6b34] shrink-0 mt-1" />
              <span>
                {lang === 'id' ? (
                  <>
                    Pindai QR Code pada sertifikat lalu <strong>periksa alamat yang terbuka</strong>.
                    QR Code pada dokumen asli selalu mengarah ke website resmi.
                  </>
                ) : (
                  <>
                    Scan the QR Code on the certificate and{' '}
                    <strong>check the opened address</strong>. QR Codes on authentic documents
                    always point to the official website.
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-[#1e6b34] shrink-0 mt-1" />
              <span>
                {lang === 'id' ? (
                  <>
                    Website resmi <strong>tidak pernah</strong> meminta pembayaran, transfer,
                    password, atau kode OTP untuk melakukan pengecekan dokumen.
                  </>
                ) : (
                  <>
                    The official website <strong>never</strong> requests payments, transfers,
                    passwords, or OTP codes to verify documents.
                  </>
                )}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Check className="h-4 w-4 text-[#1e6b34] shrink-0 mt-1" />
              <span>
                {lang === 'id'
                  ? 'Jika menemukan website tiruan atau dokumen yang dicurigai palsu, segera laporkan ke Balai/Balai Besar Kekarantinaan Kesehatan terdekat.'
                  : 'If you find an imitation website or suspected fake document, report it immediately to the nearest Health Quarantine Center.'}
              </span>
            </li>
          </ul>
        </section>

        {/* Tata Cara Pencarian (2-Column Cards) */}
        <section className="mb-7">
          <h3 className="text-[18px] font-bold text-[#2b3640] mb-1">
            {lang === 'id' ? 'Tata Cara Pencarian' : 'How to Search'}
          </h3>
          <p className="text-[13.5px] text-[#444] mb-4">
            {lang === 'id' ? (
              <>
                Pengecekan dokumen dapat dilakukan dengan <strong>2 cara</strong>. Pilih yang
                paling mudah bagi Anda:
              </>
            ) : (
              <>
                Document verification can be done in <strong>2 ways</strong>. Choose the one
                easiest for you:
              </>
            )}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Card 1 */}
            <div className="bg-white border border-[#e2e8f0] border-t-[3px] border-t-[#40ada6] rounded-lg p-5 shadow-sm flex flex-col">
              <div>
                <span className="inline-block bg-[#e6f6f4] text-[#23877f] text-[11px] font-bold uppercase tracking-[0.6px] px-2.5 py-0.5 rounded-full">
                  {lang === 'id' ? 'CARA 1' : 'METHOD 1'}
                </span>
                <h4 className="text-[16px] font-bold text-[#0b3d7a] mt-2 mb-1 flex items-center gap-2">
                  <Keyboard className="h-4 w-4" />
                  {lang === 'id' ? 'Input Nomor Dokumen' : 'Enter Document Number'}
                </h4>
                <p className="text-[13px] text-[#666] mb-3">
                  {lang === 'id'
                    ? 'Ketik nomor dokumen pada formulir di bawah halaman ini.'
                    : 'Type the document number in the form below this page.'}
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-[13px] text-[#444] mb-4">
                  <li>
                    {lang === 'id'
                      ? 'Pilih Dokumen atau Sertifikat yang akan dicek pada kolom pilihan Jenis Dokumen'
                      : 'Select the Document or Certificate type in the Document Type dropdown'}
                  </li>
                  <li>
                    {lang === 'id'
                      ? 'Masukan No Registrasi untuk Buku Kesehatan Kapal atau Nomor ICV pada kolom Nomor Dokumen/IMO No/Barcode untuk melakukan pengecekan keaslian Dokumen'
                      : 'Enter the Registration Number or ICV Number in the Document Number/Barcode field'}
                  </li>
                  <li>
                    {lang === 'id'
                      ? 'Masukan Barcode yang tertera pada sertifikat pada kolom Nomor Dokumen/IMO No/Barcode untuk melakukan pengecekan Sertifikat Lainnya'
                      : 'Enter the Barcode printed on the certificate to verify other certificates'}
                  </li>
                  <li>
                    {lang === 'id'
                      ? 'Lalu klik tombol Cari yang terdapat dibawah kolom Nomor Dokumen/IMO No/Barcode'
                      : 'Then click the Search button located below the Document Number field'}
                  </li>
                </ol>
              </div>
              <div className="mt-auto">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="bg-[#0b5ed7] hover:bg-[#094db3] text-white text-[12.5px] font-semibold px-3.5 py-2 rounded inline-flex items-center gap-1.5 transition-colors"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                  {lang === 'id' ? 'Ke Formulir Pencarian' : 'Go to Search Form'}
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-[#e2e8f0] border-t-[3px] border-t-[#40ada6] rounded-lg p-5 shadow-sm flex flex-col">
              <div>
                <span className="inline-block bg-[#e6f6f4] text-[#23877f] text-[11px] font-bold uppercase tracking-[0.6px] px-2.5 py-0.5 rounded-full">
                  {lang === 'id' ? 'CARA 2' : 'METHOD 2'}
                </span>
                <h4 className="text-[16px] font-bold text-[#0b3d7a] mt-2 mb-1 flex items-center gap-2">
                  <QrCode className="h-4 w-4" />
                  Scan QR Code
                </h4>
                <p className="text-[13px] text-[#666] mb-3">
                  {lang === 'id'
                    ? 'Lebih cepat, tanpa mengetik. Setiap dokumen memiliki QR Code.'
                    : 'Faster, no typing needed. Every document has a QR Code.'}
                </p>
                <ol className="list-decimal list-inside space-y-1.5 text-[13px] text-[#444] mb-4">
                  <li>
                    {lang === 'id'
                      ? 'Buka kamera atau aplikasi pemindai QR di smartphone Anda.'
                      : 'Open the camera or QR scanner app on your smartphone.'}
                  </li>
                  <li>
                    {lang === 'id'
                      ? 'Arahkan kamera ke QR Code yang tertera pada dokumen.'
                      : 'Point the camera at the QR Code printed on the document.'}
                  </li>
                  <li>
                    {lang === 'id'
                      ? 'Ketuk link yang muncul untuk melihat hasil pengecekan dokumen.'
                      : 'Tap the link that appears to view the document verification result.'}
                  </li>
                </ol>
              </div>
              <div className="mt-auto bg-[#f0f6ff] border border-[#d6e6fb] rounded p-3 text-[12.5px] text-[#0b3d7a] flex items-start gap-2">
                <Shield className="h-4 w-4 shrink-0 mt-0.5 text-[#0b5ed7]" />
                <span>
                  {lang === 'id' ? (
                    <>
                      Sebelum mengetuk link, pastikan alamatnya diawali{' '}
                      <strong>{origin}</strong>.
                    </>
                  ) : (
                    <>
                      Before tapping the link, make sure the address starts with{' '}
                      <strong>{origin}</strong>.
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Document Search Form */}
        <section
          id="form-pencarian"
          className="bg-[#f8fafc] border border-[#e2e8f0] rounded-lg p-5 mb-8"
        >
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="jenis_dokumen"
                  className="block text-[13.5px] font-semibold text-[#2b3640] mb-1.5"
                >
                  {lang === 'id' ? 'Jenis Dokumen' : 'Document Type'}
                </label>
                <select
                  id="jenis_dokumen"
                  value={docType}
                  onChange={(e) => setDocType(e.target.value)}
                  className="w-full border border-[#cbd5e1] rounded px-3 py-2 text-[13.5px] bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#40ada6]/40 focus:border-[#40ada6]"
                >
                  {DOCUMENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="no_dokumen"
                  className="block text-[13.5px] font-semibold text-[#2b3640] mb-1.5"
                >
                  {lang === 'id'
                    ? 'Nomor Dokumen/IMO No/Barcode/No. Porsi'
                    : 'Document Number/IMO No/Barcode'}
                </label>
                <input
                  id="no_dokumen"
                  type="text"
                  value={docNumber}
                  onChange={(e) => setDocNumber(e.target.value)}
                  placeholder="Contoh: E26-000572872"
                  className="w-full border border-[#cbd5e1] rounded px-3 py-2 text-[13.5px] bg-white text-[#333] focus:outline-none focus:ring-2 focus:ring-[#40ada6]/40 focus:border-[#40ada6]"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="bg-[#0b5ed7] hover:bg-[#094db3] text-white px-5 py-2 rounded text-[13.5px] font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <Search className="h-4 w-4" />
                {lang === 'id' ? 'Cari' : 'Search'}
              </button>
            </div>
          </form>
        </section>

        {/* Certificate Result Block */}
        {loading ? (
          <div className="py-12">
            <LoadingSpinner />
          </div>
        ) : error || !patient ? (
          <div className="max-w-lg mx-auto my-8 text-center bg-red-50 border border-red-200 rounded-lg p-8">
            <h2 className="text-lg font-bold text-red-800 mb-2">
              {lang === 'id' ? 'Dokumen Tidak Ditemukan' : 'Record Not Found'}
            </h2>
            <p className="text-sm text-red-600 mb-4">
              {lang === 'id'
                ? 'Data sertifikat vaksinasi dengan nomor tersebut tidak ditemukan dalam database.'
                : "The vaccination record you're looking for doesn't exist or has been removed."}
            </p>
            <Link
              to="/"
              className="text-[#0b5ed7] hover:underline inline-flex items-center text-sm font-semibold"
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              {lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}
            </Link>
          </div>
        ) : (
          <section id="result-block" className="mb-10">
            {/* Exact SINKARKES Yellow ICV Certificate Card */}
            <div
              id="sertifikat-wrapper"
              className="max-w-[780px] mx-auto relative overflow-hidden p-5 sm:p-7 shadow-[0_2px_10px_rgba(0,0,0,0.1)] text-[#7E7458]"
              style={{
                background:
                  'linear-gradient(36deg, rgba(141,178,227,1) 1%, rgba(245,225,159,1) 15%)',
                fontFamily: 'Verdana, sans-serif',
              }}
            >
              {/* Centered Kemenkes Watermark */}
              <img
                src={kemenkesLogo}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="pointer-events-none select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[210px] sm:h-[230px] w-auto z-0"
                style={{
                  opacity: 0.2,
                  filter: 'grayscale(100%) brightness(80%) contrast(120%)',
                }}
              />

              <div className="relative z-10">
                {/* ICV Header */}
                <div className="text-center">
                  <div className="flex justify-center mb-1.5">
                    <img
                      src={headerLogoPdf}
                      alt="Garuda Pancasila, WHO, Kemenkes, SATUSEHAT"
                      className="max-w-[260px] w-full h-auto object-contain"
                    />
                  </div>
                  <h3 className="mt-4 mb-0 text-[16px] sm:text-[18px] font-normal leading-[1.3] text-[#756B52]">
                    International Certificate of Vaccination (Prophylaxis)
                  </h3>
                  <p className="text-[13px] sm:text-[14px] leading-[1.3] text-[#7E7458] mt-0.5 mb-0">
                    Certificat International de Vaccination ou de Prophylaxie
                  </p>
                </div>

                {/* ICV Body */}
                <div className="mt-5">
                  {/* Main Data Row: Patient Info + QR Code */}
                  <div className="border-b border-[#f1d380] pb-3 mb-3 flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div className="text-[13px] sm:text-[13.5px] leading-snug text-[#7E7458]">
                      <p className="font-bold uppercase m-0 mb-1 text-[#756B52]">{patient.name}</p>
                      {patient.national_id && (
                        <p className="m-0 mb-1">Passport {patient.national_id}</p>
                      )}
                      <p className="m-0">{formatCertDate(patient.birth_date)}</p>
                    </div>

                    <div className="flex flex-col items-center self-center sm:self-auto shrink-0">
                      <div className="bg-white p-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.1)]">
                        <QRCodeSVG value={qrUrl} size={120} level="H" includeMargin={false} />
                      </div>
                      <span className="text-[11px] text-[#7E7458] mt-1 text-center">
                        {formatIcvCode(patient.slug, patient.vaccine_date)}
                      </span>
                    </div>
                  </div>

                  {/* Detail Section */}
                  <div className="text-[12px]">
                    <p className="text-[12px] font-bold m-0 text-[#756B52]">
                      In accordance with the International Health Regulations
                    </p>
                    <p className="text-[12px] m-0 mb-2 text-[#7E7458]">
                      conformément au Règlement sanitaire international
                    </p>

                    {/* Table 1: Vaccination Details */}
                    <div className="overflow-x-auto mb-5">
                      <table className="w-full text-[10.5px] sm:text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-[#e8d79c] text-[#7E7458]">
                            <th className="p-1.5 sm:p-2 align-top text-center font-normal leading-[1.4] border-r border-[#f5e19f] w-[22%]">
                              <div className="font-bold text-[#756B52]">Vaccine or Prophylaxis</div>
                              <div>Vaccin ou agent prophylactique</div>
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-normal leading-[1.4] border-r border-[#f5e19f] w-[24%]">
                              <div className="font-bold text-[#756B52]">
                                Manufacturer and Batch no. of vaccine or prophylaxis
                              </div>
                              <div>
                                Fabricant du vaccin ou de l&apos;agent prophylactique et numero du
                                lot
                              </div>
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-normal leading-[1.4] border-r border-[#f5e19f] w-[14%]">
                              <div className="font-bold text-[#756B52]">Date</div>
                              <div>Date</div>
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-normal leading-[1.4] border-r border-[#f5e19f] w-[14%]">
                              <div className="font-bold text-[#756B52]">Valid Until</div>
                              <div>Valable jusqu&apos;au</div>
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-normal leading-[1.4] w-[26%]">
                              <div className="font-bold text-[#756B52]">
                                Administering Location &amp; Supervising Clinician
                              </div>
                              <div>Lieu d&apos;administration et Clinicien superviseur</div>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="text-[#7E7458]">
                            <td className="p-1.5 sm:p-2 align-top leading-[1.4] font-bold uppercase text-[#756B52]">
                              {patient.vaccine_type}
                            </td>
                            <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                              {manufacturerBatch}
                            </td>
                            <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                              {formatCertDate(patient.vaccine_date)}
                            </td>
                            <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                              {formatCertDate(patient.valid_until)}
                            </td>
                            <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                              <div>{patient.administration_location}</div>
                              {patient.doctor_name && <div>{patient.doctor_name}</div>}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Table 2: Disease Targeted / Booster */}
                    <div className="overflow-x-auto">
                      <table className="w-full text-[10.5px] sm:text-[11px] border-collapse">
                        <thead>
                          <tr className="bg-[#e8d79c] text-[#756B52]">
                            <th className="p-1.5 sm:p-2 align-top text-center font-bold leading-[1.4] border-r border-[#f5e19f] w-[18%]">
                              Disease targeted
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-bold leading-[1.4] border-r border-[#f5e19f] w-[10%]">
                              Date
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-bold leading-[1.4] border-r border-[#f5e19f] w-[34%]">
                              Manufacture and Batch No. of vaccine or prophylaxis
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-bold leading-[1.4] border-r border-[#f5e19f] w-[14%]">
                              Next Booster
                            </th>
                            <th className="p-1.5 sm:p-2 align-top text-center font-bold leading-[1.4] w-[24%]">
                              Official stamp and signature
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {hasSecondRowData ? (
                            <tr className="text-[#7E7458]">
                              <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                                {patient.disease_targeted}
                              </td>
                              <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                                {formatCertDate(patient.disease_date)}
                              </td>
                              <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                                {patient.manufacture_brand_batch}
                              </td>
                              <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                                {formatCertDate(patient.next_booster_date)}
                              </td>
                              <td className="p-1.5 sm:p-2 align-top leading-[1.4]">
                                {patient.official_stamp_signature}
                              </td>
                            </tr>
                          ) : (
                            <tr>
                              <td colSpan={5} className="h-6" />
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* ICV Footer */}
                  <div className="mt-6 text-center text-[11px] leading-[1.4] text-[#7E7458]">
                    <p className="m-0 text-[#756B52]">Penafian (Disclaimer):</p>
                    <p className="m-0 mb-3">
                      Nomor kode ICV elektronik (eICV) berbeda dengan nomor seri ICV fisik
                    </p>
                    <p className="m-0 text-[#756B52]">
                      This certificate was issued by Ministry of Health of Indonesia
                    </p>
                    <p className="m-0">
                      Ce certificat a été délivré par le ministère Indonésien de la Santé
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Verification Timestamp Disclaimer Below Certificate */}
            <div
              id="result-disclaimer"
              className="max-w-[780px] mx-auto mt-3 text-[13px] text-[#555] flex items-start gap-1.5"
            >
              <Info className="h-4 w-4 text-[#0b5ed7] shrink-0 mt-0.5" />
              <span>
                {lang === 'id' ? (
                  <>
                    Hasil verifikasi ini hanya sah apabila diakses melalui{' '}
                    <strong>{origin}</strong>. Diverifikasi pada {verifiedTimestamp}.
                  </>
                ) : (
                  <>
                    This verification result is only valid when accessed via{' '}
                    <strong>{origin}</strong>. Verified on {verifiedTimestamp}.
                  </>
                )}
              </span>
            </div>
          </section>
        )}
      </main>

      {/* SINKARKES 5-Column Footer */}
      <footer className="bg-[#212529] text-[#adb5bd] border-t-[4px] border-t-[#40ada6] mt-auto">
        <div className="max-w-[1140px] mx-auto px-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 text-[12.5px]">
            {/* Col 1: Help Desk */}
            <div className="lg:col-span-1">
              <h4 className="text-white font-bold text-[14px] mb-3 flex items-center gap-1.5">
                <LifeBuoy className="h-4 w-4 text-[#40ada6]" />
                Help Desk
              </h4>
              <p className="leading-relaxed mb-2">
                Direktorat Surveilans dan Karantina Kesehatan
                <br />
                Direktorat Jenderal Pencegahan dan Pengendalian Penyakit
                <br />
                Kementerian Kesehatan RI
              </p>
              <ul className="space-y-1.5 text-[12px]">
                <li className="flex items-start gap-1.5">
                  <Building2 className="h-3.5 w-3.5 text-[#40ada6] shrink-0 mt-0.5" />
                  <span>
                    Kantor Ditjen P2P Kementerian Kesehatan RI Gedung dr. M. Adhyatma lantai 6
                  </span>
                </li>
                <li className="flex items-start gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#40ada6] shrink-0 mt-0.5" />
                  <span>Jl. HR Rasuna Said Kav. X-5 No. 4-9 Jakarta Selatan</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#40ada6] shrink-0" />
                  <span>sinkarkes@kemkes.go.id</span>
                </li>
              </ul>
            </div>

            {/* Col 2: Pelayanan */}
            <div>
              <h4 className="text-white font-bold text-[14px] mb-3 flex items-center gap-1.5">
                <Stethoscope className="h-4 w-4 text-[#40ada6]" />
                Pelayanan
              </h4>
              <ul className="space-y-1.5">
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Registrasi Vaksinasi Internasional
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Kontak Kami
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: SINKARKES */}
            <div>
              <h4 className="text-white font-bold text-[14px] mb-3 flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-[#40ada6]" />
                SINKARKES
              </h4>
              <ul className="space-y-1.5">
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Login
                  </Link>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Email
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Balai Karkes */}
            <div>
              <h4 className="text-white font-bold text-[14px] mb-3 flex items-center gap-1.5">
                <Building2 className="h-4 w-4 text-[#40ada6]" />
                Balai Karkes
              </h4>
              <ul className="space-y-1.5">
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Profil Balai Kekarantinaan Kesehatan
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Berita
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Pengumuman
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Kegiatan
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Referensi &amp; Peraturan
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    International Health Regulations
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 5: LINKS */}
            <div>
              <h4 className="text-white font-bold text-[14px] mb-3 flex items-center gap-1.5">
                <Link2 className="h-4 w-4 text-[#40ada6]" />
                LINKS
              </h4>
              <ul className="space-y-1.5">
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Kementerian Kesehatan
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Pusat Kesehatan Haji
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Direktorat Bina Gizi dan KIA
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Ditjen PP &amp; PL
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    Jaminan Kesehatan Nasional
                  </a>
                </li>
                <li>
                  <a href="#cek-dokumen" className="hover:text-white transition-colors">
                    WHO
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="bg-[#181b1e] border-t border-[#2c3136]">
          <div className="max-w-[1140px] mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#868e96]">
            <p className="m-0 text-center sm:text-left">
              Copyright &copy; {new Date().getFullYear()} Direktorat Surveilans dan Karantina
              Kesehatan &mdash; Direktorat Jenderal Pencegahan dan Pengendalian Penyakit &mdash;
              Kementerian Kesehatan RI
            </p>
            <a href="#cek-dokumen" className="hover:text-white transition-colors shrink-0">
              Kontak Kami
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PatientView;
