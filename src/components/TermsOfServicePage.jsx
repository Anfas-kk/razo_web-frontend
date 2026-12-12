import React from 'react';
import { Mail, MapPin, Globe } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import LegalPageLayout, { LegalSection, LegalBulletList } from './LegalPageLayout';

export default function TermsOfServicePage({ onBack }) {
  const { brandInfo: BRAND_INFO } = useCatalog();

  const addressText = [
    BRAND_INFO?.address?.line1 || '2nd Floor, PK Commercial Complex',
    BRAND_INFO?.address?.line2 || '61/855, Cherooty Rd, Mananchira',
    BRAND_INFO?.address?.city || 'Kozhikode',
    BRAND_INFO?.address?.state || 'Kerala',
    BRAND_INFO?.address?.pincode || '673032',
    BRAND_INFO?.address?.country || 'India',
  ].join(', ');

  const email = BRAND_INFO?.email || 'razodiamondsllp@gmail.com';
  const website = BRAND_INFO?.website || 'RAZODIAMONDS.IN';

  return (
    <LegalPageLayout
      id="razo-terms-page"
      crumbLabel="Terms of Service"
      title="Terms of Service"
      onBack={onBack}
    >
      <LegalSection number="1" title="Acceptance of Terms">
        <p>
          Welcome to RAZO DIAMONDS (&ldquo;RAZO&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;). By accessing or using our website, submitting an enquiry or consultation request, or interacting with our business, you agree to be bound by these Terms of Service (&ldquo;Terms&rdquo;) and our Privacy Policy.
        </p>
        <p>
          If you do not agree with any part of these Terms, please discontinue use of this website.
        </p>
      </LegalSection>

      <LegalSection number="2" title="Website Purpose & Direct Atelier Transactions">
        <p>
          <strong className="text-[#F6F1E8] font-semibold">
            Our website is operated strictly for brand presentation, jewellery showcase, indicative bullion rate display, and customer consultation or enquiry requests.
          </strong>{' '}
          It does not currently operate as an online e-commerce checkout or electronic payment portal.
        </p>
        <p>
          All jewellery purchases, bespoke commissions, and old-gold evaluations are concluded directly through our flagship atelier or authorised business correspondence, governed by the final invoice, specification sheet, and applicable legal documentation issued at the time of transaction.
        </p>
      </LegalSection>

      <LegalSection number="3" title="Product Information, Pricing & Bullion Rates">
        <p>
          We strive to present jewellery imagery, specifications, carat weights, and descriptions as accurately as possible. However, natural gemstones and handcrafted jewellery may exhibit subtle variations in colour, setting dimensions, or finished metal weight.
        </p>
        <LegalBulletList
          items={[
            'Displayed prices and live bullion rates are indicative reference values and do not constitute a binding offer until confirmed in a formal atelier quotation or invoice.',
            'Final billing reflects exact gold or platinum weight, purity, diamond specifications, making charges, customisation requirements, and applicable taxes (including GST) prevailing at the time of invoicing.',
            'RAZO reserves the right to update catalogue availability, designs, specifications, and pricing without prior notice.',
          ]}
        />
      </LegalSection>

      <LegalSection number="4" title="Certifications & Hallmarking">
        <p>
          RAZO DIAMONDS deals exclusively in 100% natural, conflict-free diamonds sourced in compliance with the Kimberley Process, independently certified by recognised gemological laboratories such as GIA or IGI, and set in BIS Hallmarked 18K/22K gold or certified Pt 950 platinum.
        </p>
        <p>
          Original laboratory certificates and hallmark documentation provided at purchase must be preserved and presented for future exchange, cash-back, or verification requests.
        </p>
      </LegalSection>

      <LegalSection number="5" title="Exchange, Cash-Back & Lifetime Repair Warranty">
        <p>
          Subject to physical inspection by our gemologists and goldsmiths and presentation of original invoices and certificates, certified RAZO creations are eligible for:
        </p>
        <LegalBulletList
          items={[
            '95% value on lifetime upgrades and exchanges.',
            '90% guaranteed value on cash-back returns for certified natural diamonds.',
            'Lifetime repair warranty covering structural prong maintenance and complimentary ultrasonic spa cleaning at our atelier.',
          ]}
        />
        <p>
          Damage resulting from unauthorised third-party alterations, accidental impact, chemical exposure, or missing stones outside normal wear inspection may be subject to separate assessment and repair charges.
        </p>
      </LegalSection>

      <LegalSection number="6" title="Old Gold Evaluation & Purchase">
        <p>
          When old gold is presented to RAZO for evaluation, exchange, or purchase, final valuation is determined after testing weight, purity, and applicable deductions in the customer&rsquo;s presence or per documented atelier testing procedures.
        </p>
        <p>
          RAZO may require valid government-issued identity verification and transaction acknowledgements as required by applicable Indian law and anti-fraud practices.
        </p>
      </LegalSection>

      <LegalSection number="7" title="Bespoke Commissions & Private Consultations">
        <p>
          Submitting a consultation or bespoke design request through our website expresses interest in a private appointment or custom quotation and does not create a binding manufacturing contract until design specifications, gemstone selection, timelines, and commercial terms are mutually confirmed.
        </p>
      </LegalSection>

      <LegalSection number="8" title="Intellectual Property">
        <p>
          All content on this website—including the RAZO DIAMONDS name, logo, jewellery designs, photography, motion films, product descriptions, graphics, and layout—is the intellectual property of RAZO DIAMONDS LLP or its licensors and is protected under applicable Indian copyright, trademark, and design laws.
        </p>
        <p>
          No material from this website may be copied, reproduced, republished, distributed, or commercially exploited without our prior written consent.
        </p>
      </LegalSection>

      <LegalSection number="9" title="Acceptable Use">
        <p>When using our website, you agree not to:</p>
        <LegalBulletList
          items={[
            'Use the website for any unlawful, fraudulent, or misleading purpose.',
            'Attempt to gain unauthorised access to restricted systems, admin portals, APIs, or servers.',
            'Use automated scraping, bots, or data-harvesting tools against the website or catalogue.',
            'Interfere with website security, availability, or performance.',
          ]}
        />
      </LegalSection>

      <LegalSection number="10" title="Third-Party Links & External Services">
        <p>
          Our website may include links to third-party social media platforms or external services. Such links are provided for convenience only. RAZO does not control and is not responsible for the content, availability, or practices of external websites.
        </p>
      </LegalSection>

      <LegalSection number="11" title="Limitation of Liability">
        <p>
          To the maximum extent permitted by applicable law, the website and its informational content are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. RAZO DIAMONDS LLP shall not be liable for any indirect, incidental, consequential, or special damages arising from your access to, use of, or inability to use the website, or from reliance on indicative rates or catalogue previews prior to formal atelier invoicing.
        </p>
      </LegalSection>

      <LegalSection number="12" title="Governing Law & Jurisdiction">
        <p>
          These Terms of Service and any disputes arising out of or in connection with this website or our services shall be governed by and construed in accordance with the laws of India. Subject to applicable law, the courts at Kozhikode, Kerala shall have jurisdiction.
        </p>
      </LegalSection>

      <LegalSection number="13" title="Changes to These Terms">
        <p>
          RAZO may revise these Terms of Service from time to time to reflect updates to our operations, legal requirements, or website functionality. Any updated Terms will be published on this page with a revised &ldquo;Last Updated&rdquo; date. Continued use of the website constitutes acceptance of the revised Terms.
        </p>
      </LegalSection>

      <LegalSection number="14" title="Contact Information">
        <p>For questions regarding these Terms of Service, please contact:</p>

        <div className="rounded-xl bg-[#0D0315] border border-[#E5C99B]/20 p-5 space-y-3">
          <div className="font-cinzel text-base font-semibold text-[#F6F1E8]">
            RAZO DIAMONDS
          </div>
          <div className="text-xs sm:text-sm space-y-2 text-[#F6F1E8]/80">
            <p>
              <strong className="text-[#E5C99B] font-medium">Legal Business Name:</strong> RAZO DIAMONDS LLP
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#E5C99B] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#E5C99B] font-medium">Atelier Address:</strong> {addressText}
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#E5C99B] shrink-0" />
              <span>
                <strong className="text-[#E5C99B] font-medium">Email:</strong>{' '}
                <a href={`mailto:${email}`} className="text-[#E5C99B] hover:underline">
                  {email}
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#E5C99B] shrink-0" />
              <span>
                <strong className="text-[#E5C99B] font-medium">Website:</strong> {website}
              </span>
            </p>
          </div>
        </div>
      </LegalSection>
    </LegalPageLayout>
  );
}
