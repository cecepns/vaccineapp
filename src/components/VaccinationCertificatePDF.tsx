import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
  Svg,
  Defs,
  LinearGradient,
  Stop,
  Rect,
} from '@react-pdf/renderer';
import { format, isValid } from 'date-fns';
import type { Patient } from '../types/patient';
import headerLogoPdf from '../assets/header-logo-pdf.png';
import verdanaRegular from '../assets/fonts/Verdana.ttf';
import verdanaBold from '../assets/fonts/Verdana-Bold.ttf';
import { formatIcvCode } from '../utils/formatIcvCode';

Font.register({
  family: 'Verdana',
  fonts: [
    { src: verdanaRegular, fontWeight: 400 },
    { src: verdanaBold, fontWeight: 700 },
  ],
});

Font.registerHyphenationCallback((word) => [word]);

const PAGE_BG = '#F4E19F';
const HEADER_BG = '#E6D69C';
const LINE_COLOR = '#E8CA74';
const TEXT_PRIMARY = '#756B52';
const TEXT_SECONDARY = '#7E7458';

const formatCertDate = (dateStr?: string) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (!isValid(date)) return '';
  return format(date, 'do MMMM yyyy');
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: PAGE_BG,
    paddingTop: 12,
    paddingBottom: 24,
    paddingHorizontal: 22,
    fontFamily: 'Verdana',
    color: TEXT_SECONDARY,
    position: 'relative',
  },
  bottomLeftGlow: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 340,
    height: 440,
  },
  watermark: {
    position: 'absolute',
    top: 246,
    left: 218,
    width: 158,
    opacity: 0.28,
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  headerLogo: {
    width: 228,
    height: 78,
    objectFit: 'contain',
    marginBottom: 12,
  },
  title: {
    fontSize: 13.5,
    fontWeight: 400,
    textAlign: 'center',
    marginTop: 0,
    marginBottom: 3,
    color: TEXT_PRIMARY,
  },
  subtitle: {
    fontSize: 9.5,
    fontWeight: 400,
    textAlign: 'center',
    marginBottom: 0,
    color: TEXT_SECONDARY,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
    paddingHorizontal: 4,
    alignItems: 'flex-start',
  },
  patientInfo: {
    flex: 1,
    paddingRight: 20,
    paddingTop: 2,
  },
  patientName: {
    fontSize: 10,
    fontWeight: 700,
    marginBottom: 4,
    textTransform: 'uppercase',
    color: TEXT_PRIMARY,
  },
  patientDetail: {
    fontSize: 9.5,
    fontWeight: 400,
    marginBottom: 3,
    color: TEXT_SECONDARY,
  },
  qrWrapper: {
    alignItems: 'center',
    marginRight: 8,
  },
  qrBox: {
    backgroundColor: '#FFFFFF',
    padding: 2.5,
  },
  qrImage: {
    width: 84,
    height: 84,
  },
  qrSlug: {
    fontSize: 9,
    fontWeight: 400,
    marginTop: 2.5,
    textAlign: 'center',
    color: TEXT_SECONDARY,
  },
  introSection: {
    alignItems: 'flex-start',
    borderTopWidth: 1.5,
    borderTopColor: LINE_COLOR,
    paddingTop: 18,
    marginBottom: 8,
  },
  introTextEn: {
    fontSize: 9.5,
    textAlign: 'left',
    fontWeight: 700,
    color: TEXT_PRIMARY,
    marginBottom: 4,
  },
  introTextFr: {
    fontSize: 9.5,
    textAlign: 'left',
    fontWeight: 400,
    color: TEXT_SECONDARY,
    marginBottom: 0,
  },
  table: {
    marginBottom: 0,
  },
  tableHeaderRow: {
    flexDirection: 'row',
    backgroundColor: HEADER_BG,
  },
  tableSecondHeaderRow: {
    flexDirection: 'row',
    backgroundColor: HEADER_BG,
    marginTop: 28,
  },
  tableDataRow: {
    flexDirection: 'row',
    paddingTop: 12,
    paddingBottom: 14,
  },
  headerCellDivider: {
    borderRightWidth: 1.2,
    borderRightColor: PAGE_BG,
  },
  col1: { width: '23.0%', paddingVertical: 10, paddingHorizontal: 6 },
  col2: { width: '24.5%', paddingVertical: 10, paddingHorizontal: 6 },
  col3: { width: '13.5%', paddingVertical: 10, paddingHorizontal: 6 },
  col4: { width: '14.5%', paddingVertical: 10, paddingHorizontal: 6 },
  col5: { width: '24.5%', paddingVertical: 10, paddingHorizontal: 6 },
  colData1: { width: '23.0%', paddingHorizontal: 8 },
  colData2: { width: '24.5%', paddingHorizontal: 8 },
  colData3: { width: '13.5%', paddingHorizontal: 8 },
  colData4: { width: '14.5%', paddingHorizontal: 8 },
  colData5: { width: '24.5%', paddingHorizontal: 8 },
  col2b: { width: '18.2%', paddingVertical: 10, paddingHorizontal: 6 },
  col3b: { width: '7.5%', paddingVertical: 10, paddingHorizontal: 4 },
  col4b: { width: '36.4%', paddingVertical: 10, paddingHorizontal: 6 },
  col5b: { width: '14.3%', paddingVertical: 10, paddingHorizontal: 6 },
  col6b: { width: '23.6%', paddingVertical: 10, paddingHorizontal: 6 },
  colData2b: { width: '18.2%', paddingHorizontal: 8 },
  colData3b: { width: '7.5%', paddingHorizontal: 4 },
  colData4b: { width: '36.4%', paddingHorizontal: 8 },
  colData5b: { width: '14.3%', paddingHorizontal: 8 },
  colData6b: { width: '23.6%', paddingHorizontal: 8 },
  headerCellEn: {
    fontSize: 8.8,
    fontWeight: 700,
    color: TEXT_PRIMARY,
    textAlign: 'center',
    lineHeight: 1.45,
  },
  headerCellFr: {
    fontSize: 8.8,
    fontWeight: 400,
    color: TEXT_SECONDARY,
    textAlign: 'center',
    lineHeight: 1.45,
  },
  dataCellBold: {
    fontSize: 8.8,
    fontWeight: 700,
    color: TEXT_PRIMARY,
    textTransform: 'uppercase',
    lineHeight: 1.5,
  },
  dataCell: {
    fontSize: 8.8,
    fontWeight: 400,
    color: TEXT_SECONDARY,
    lineHeight: 1.5,
  },
  footer: {
    position: 'absolute',
    bottom: 24,
    left: 22,
    right: 22,
    alignItems: 'center',
  },
  disclaimerTitle: {
    fontSize: 9.5,
    fontWeight: 400,
    textAlign: 'center',
    color: TEXT_PRIMARY,
    marginBottom: 4,
  },
  disclaimerBody: {
    fontSize: 9.5,
    fontWeight: 400,
    textAlign: 'center',
    color: TEXT_SECONDARY,
    marginBottom: 24,
  },
  footerIssued: {
    fontSize: 10,
    fontWeight: 400,
    textAlign: 'center',
    color: TEXT_PRIMARY,
    marginBottom: 3,
  },
  footerIssuedFr: {
    fontSize: 10,
    fontWeight: 400,
    textAlign: 'center',
    color: TEXT_SECONDARY,
  },
});

interface VaccinationCertificatePDFProps {
  patient: Patient;
  qrDataUrl: string;
  verifyUrl: string;
  watermarkDataUrl: string;
}

const VaccinationCertificatePDF = ({
  patient,
  qrDataUrl,
  watermarkDataUrl,
}: VaccinationCertificatePDFProps) => {
  const manufacturerBatch =
    patient.vaccine_batch_number || patient.manufacture_brand_batch || '';
  const administeringClinician = [patient.administration_location, patient.doctor_name]
    .filter(Boolean)
    .join('\n');

  const validUntil = formatCertDate(patient.valid_until);

  const hasSecondRowData = Boolean(
    patient.disease_targeted ||
      patient.disease_date ||
      patient.manufacture_brand_batch ||
      patient.next_booster_date ||
      patient.official_stamp_signature
  );

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Svg style={styles.bottomLeftGlow} viewBox="0 0 340 440">
          <Defs>
            <LinearGradient id="cornerGlow" x1="0" y1="1" x2="0.68" y2="0.32">
              <Stop offset="0%" stopColor="#8FB0D9" stopOpacity={0.85} />
              <Stop offset="42%" stopColor="#B6C9C8" stopOpacity={0.5} />
              <Stop offset="100%" stopColor="#F4E19F" stopOpacity={0} />
            </LinearGradient>
          </Defs>
          <Rect x="0" y="0" width="340" height="440" fill="url(#cornerGlow)" />
        </Svg>

        <Image src={watermarkDataUrl} style={styles.watermark} />

        <View style={styles.headerSection}>
          <Image src={headerLogoPdf} style={styles.headerLogo} />
          <Text style={styles.title}>International Certificate of Vaccination (Prophylaxis)</Text>
          <Text style={styles.subtitle}>
            Certificat International de Vaccination ou de Prophylaxie
          </Text>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.patientInfo}>
            <Text style={styles.patientName}>{patient.name}</Text>
            {patient.national_id && (
              <Text style={styles.patientDetail}>Passport {patient.national_id}</Text>
            )}
            <Text style={styles.patientDetail}>{formatCertDate(patient.birth_date)}</Text>
          </View>
          <View style={styles.qrWrapper}>
            <View style={styles.qrBox}>
              <Image src={qrDataUrl} style={styles.qrImage} />
            </View>
            <Text style={styles.qrSlug}>
              {formatIcvCode(patient.slug, patient.vaccine_date)}
            </Text>
          </View>
        </View>

        <View style={styles.introSection}>
          <Text style={styles.introTextEn}>
            In accordance with the International Health Regulations
          </Text>
          <Text style={styles.introTextFr}>
            conformément au Règlement sanitaire international
          </Text>
        </View>

        <View style={styles.table}>
          <View style={styles.tableHeaderRow}>
            <View style={[styles.col1, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>Vaccine or Prophylaxis</Text>
              <Text style={styles.headerCellFr}>Vaccin ou agent prophylactique</Text>
            </View>
            <View style={[styles.col2, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>
                Manufacturer and Batch no. of vaccine or prophylaxis
              </Text>
              <Text style={styles.headerCellFr}>
                Fabricant du vaccin ou de l&apos;agent prophylactique et numero du lot
              </Text>
            </View>
            <View style={[styles.col3, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>Date</Text>
              <Text style={styles.headerCellFr}>Date</Text>
            </View>
            <View style={[styles.col4, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>Valid Until</Text>
              <Text style={styles.headerCellFr}>Valable jusqu&apos;au</Text>
            </View>
            <View style={styles.col5}>
              <Text style={styles.headerCellEn}>
                Administering Location &amp; Supervising Clinician
              </Text>
              <Text style={styles.headerCellFr}>
                Lieu d&apos;administration et Clinicien superviseur
              </Text>
            </View>
          </View>

          <View style={styles.tableDataRow}>
            <View style={styles.colData1}>
              <Text style={styles.dataCellBold}>{patient.vaccine_type}</Text>
            </View>
            <View style={styles.colData2}>
              <Text style={styles.dataCell}>{manufacturerBatch}</Text>
            </View>
            <View style={styles.colData3}>
              <Text style={styles.dataCell}>{formatCertDate(patient.vaccine_date)}</Text>
            </View>
            <View style={styles.colData4}>
              <Text style={styles.dataCell}>{validUntil}</Text>
            </View>
            <View style={styles.colData5}>
              <Text style={styles.dataCell}>{administeringClinician}</Text>
            </View>
          </View>

          <View style={styles.tableSecondHeaderRow}>
            <View style={[styles.col2b, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>Disease targeted</Text>
            </View>
            <View style={[styles.col3b, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>Date</Text>
            </View>
            <View style={[styles.col4b, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>
                Manufacture and Batch No. of vaccine or prophylaxis
              </Text>
            </View>
            <View style={[styles.col5b, styles.headerCellDivider]}>
              <Text style={styles.headerCellEn}>Next Booster</Text>
            </View>
            <View style={styles.col6b}>
              <Text style={styles.headerCellEn}>Official stamp and signature</Text>
            </View>
          </View>

          {hasSecondRowData && (
            <View style={styles.tableDataRow}>
              <View style={styles.colData2b}>
                <Text style={styles.dataCell}>{patient.disease_targeted}</Text>
              </View>
              <View style={styles.colData3b}>
                <Text style={styles.dataCell}>{formatCertDate(patient.disease_date)}</Text>
              </View>
              <View style={styles.colData4b}>
                <Text style={styles.dataCell}>{patient.manufacture_brand_batch}</Text>
              </View>
              <View style={styles.colData5b}>
                <Text style={styles.dataCell}>{formatCertDate(patient.next_booster_date)}</Text>
              </View>
              <View style={styles.colData6b}>
                <Text style={styles.dataCell}>{patient.official_stamp_signature}</Text>
              </View>
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.disclaimerTitle}>Penafisan (Disclaimer):</Text>
          <Text style={styles.disclaimerBody}>
            Nomor kode ICV elektronik (eICV) berbeda dengan nomor seri ICV fisik
          </Text>
          <Text style={styles.footerIssued}>
            This certificate was issued by Ministry of Health of Indonesia
          </Text>
          <Text style={styles.footerIssuedFr}>
            Ce certificat a été délivré par le ministère Indonésien de la Santé
          </Text>
        </View>
      </Page>
    </Document>
  );
};

export default VaccinationCertificatePDF;
