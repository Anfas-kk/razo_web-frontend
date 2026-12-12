import React from 'react';
import { Mail, MapPin, Globe } from 'lucide-react';
import { useCatalog } from '../context/CatalogContext';
import LegalPageLayout, { LegalSection, LegalBulletList } from './LegalPageLayout';

export default function PrivacyPolicyPage({ onBack }) {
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
      id="razo-privacy-page"
      crumbLabel="Privacy Policy"
      title="Privacy Policy"
      onBack={onBack}
    >
      <LegalSection number="1" title="Introduction">
        <p>
          RAZO DIAMONDS (&ldquo;RAZO&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo; or &ldquo;us&rdquo;) respects the privacy of individuals who visit our website, contact us, purchase jewellery from us, sell old gold to us, or interact with our business.
        </p>
        <p>
          This Privacy Policy explains how RAZO DIAMONDS collects, uses, stores, shares and protects personal information in connection with our website, jewellery business, manufacturing operations, supplier relationships and in-person transactions.
        </p>
        <p>
          Our business currently operates through direct customer interactions and business operations.{' '}
          <strong className="text-[#F6F1E8] font-semibold">
            Our website is intended for brand information, product presentation and customer enquiries. It does not currently operate as an online jewellery shopping or payment platform.
          </strong>
        </p>
        <p>
          We aim to handle personal information responsibly and in accordance with applicable Indian laws, including the Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000, and other applicable legal and regulatory requirements, as and when applicable.
        </p>
      </LegalSection>

      <LegalSection number="2" title="Information We Collect">
        <p>
          We may collect personal and business information that individuals provide directly to us or that is generated through their interactions and transactions with RAZO.
        </p>

        <div className="space-y-2 pt-1">
          <h3 className="font-cinzel text-sm font-semibold text-[#F6F1E8]">
            A. Customer Information
          </h3>
          <p>When customers contact RAZO, visit our premises or purchase jewellery, we may collect:</p>
          <LegalBulletList
            items={[
              'Full name and contact number.',
              'Email address and residential or communication address, where required.',
              'Customer preferences and jewellery requirements.',
              'Product specifications, design preferences and customisation instructions.',
              'Customer communication and enquiry history.',
              'Billing and transaction information.',
            ]}
          />
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="font-cinzel text-sm font-semibold text-[#F6F1E8]">
            B. Jewellery Purchase and Billing Information
          </h3>
          <p>When jewellery is purchased or billed through RAZO, we may record:</p>
          <LegalBulletList
            items={[
              'Invoice and billing details.',
              'Jewellery descriptions and product identification details.',
              'Gold type, purity, weight and other relevant specifications.',
              'Diamond details, including carat weight and relevant product specifications.',
              'Making charges, applicable taxes and other billing components.',
              'Payment method and payment transaction references.',
              'Payment, collection and outstanding balance records, where applicable.',
            ]}
          />
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="font-cinzel text-sm font-semibold text-[#F6F1E8]">
            C. Old Gold Purchase Information
          </h3>
          <p>
            When an individual brings old gold to RAZO for evaluation and a possible purchase, we may collect information necessary to evaluate, document and complete the transaction, including:
          </p>
          <LegalBulletList
            items={[
              "Seller's name and contact information.",
              'Identity or verification details, where legally required or reasonably necessary for fraud prevention.',
              'Description of the old gold item.',
              'Recorded weight, purity and evaluation details.',
              'Agreed transaction value and applicable deductions, if any.',
              'Payment method and payment reference.',
              'Purchase receipt, transaction acknowledgement and related records.',
              'Relevant photographs or supporting documents, where necessary and lawfully collected.',
            ]}
          />
          <p>
            We collect such information to document the transaction, maintain accurate business records, prevent fraud and meet applicable legal obligations.
          </p>
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="font-cinzel text-sm font-semibold text-[#F6F1E8]">
            D. Supplier and Raw-Material Purchase Information
          </h3>
          <p>
            As part of our jewellery manufacturing and procurement operations, RAZO may collect information relating to suppliers, vendors, manufacturers and other business partners, including:
          </p>
          <LegalBulletList
            items={[
              'Supplier or business name.',
              'Contact person and authorised representative details.',
              'Business address, telephone number and email address.',
              'GST registration and other business identification details, where applicable.',
              'Purchase orders, quotations and supplier invoices.',
              'Gold, diamond and other raw-material descriptions.',
              'Material weight, purity, quality and valuation information.',
              'Payment details and transaction references.',
              'Supplier account, purchase and outstanding payment records.',
            ]}
          />
        </div>

        <div className="space-y-2 pt-2">
          <h3 className="font-cinzel text-sm font-semibold text-[#F6F1E8]">
            E. Website and Automatically Collected Information
          </h3>
          <p>
            When visitors access our website, we may collect certain technical information, depending on the website features and technologies enabled, including:
          </p>
          <LegalBulletList
            items={[
              'IP address.',
              'Browser type and operating system.',
              'Device information.',
              'Pages visited and approximate usage information.',
              'Website enquiry and form-submission details.',
              'Cookies and similar technologies, where enabled.',
            ]}
          />
          <p>
            We do not currently offer online jewellery checkout or online order placement through our website.
          </p>
        </div>
      </LegalSection>

      <LegalSection number="3" title="How We Use Personal Information">
        <p>RAZO may use personal information for legitimate business purposes, including:</p>
        <LegalBulletList
          items={[
            'Responding to customer enquiries and requests.',
            'Providing jewellery product information and quotations.',
            'Preparing customer bills, invoices and transaction documents.',
            'Managing customer orders and jewellery customisation requirements.',
            'Recording old-gold evaluations and purchase transactions.',
            'Processing payments and maintaining transaction records.',
            'Purchasing gold, diamonds and other raw materials from suppliers.',
            'Managing supplier relationships and procurement activities.',
            'Maintaining accounting, inventory and financial records.',
            'Handling customer complaints, service requests and after-sales support.',
            'Preventing fraud and unauthorised transactions.',
            'Maintaining security at our business premises and systems.',
            'Complying with applicable tax, accounting, audit and legal requirements.',
            'Improving our website, customer experience and business operations.',
            'Sending business updates, promotional information or offers where permitted and, where required, with consent.',
          ]}
        />
        <p>
          We will seek to use personal information only for the purposes for which it was collected or other lawful and compatible purposes.
        </p>
      </LegalSection>

      <LegalSection number="4" title="Website Cookies and Similar Technologies">
        <p>
          Our website may use cookies and similar technologies to support its functionality, understand website usage, improve performance and maintain security.
        </p>
        <p>Depending on the technologies enabled, cookies may be used for:</p>
        <LegalBulletList
          items={[
            'Essential website functionality.',
            'Website performance and analytics.',
            'Remembering user preferences.',
            'Security and fraud prevention.',
          ]}
        />
        <p>
          Visitors may manage or disable cookies through their browser settings. Certain website features may not function as intended if essential cookies are disabled.
        </p>
        <p>
          Where required by applicable law, we will provide appropriate information and obtain consent before using non-essential cookies or similar technologies.
        </p>
      </LegalSection>

      <LegalSection number="5" title="How We Share Personal Information">
        <p>RAZO does not sell personal information as a business activity.</p>
        <p>
          We may share relevant information with trusted parties where necessary for business operations, service delivery or legal compliance. These parties may include:
        </p>

        <div className="space-y-3 pt-1">
          <div>
            <h3 className="font-semibold text-[#F6F1E8]">A. Banks and Payment Service Providers</h3>
            <p className="text-[#F6F1E8]/75">For processing payments, refunds, settlements and transaction verification.</p>
          </div>
          <div>
            <h3 className="font-semibold text-[#F6F1E8]">B. Accountants, Auditors and Tax Professionals</h3>
            <p className="text-[#F6F1E8]/75">For bookkeeping, financial reporting, GST compliance, statutory audits and other accounting requirements.</p>
          </div>
          <div>
            <h3 className="font-semibold text-[#F6F1E8]">C. Technology and IT Service Providers</h3>
            <p className="text-[#F6F1E8]/75">For website hosting, ERP systems, database management, technical support, data security and business infrastructure.</p>
          </div>
          <div>
            <h3 className="font-semibold text-[#F6F1E8]">D. Suppliers and Business Partners</h3>
            <p className="text-[#F6F1E8]/75">For procurement, purchase coordination, manufacturing and other relevant business activities, where sharing is necessary.</p>
          </div>
          <div>
            <h3 className="font-semibold text-[#F6F1E8]">E. Logistics and Delivery Partners</h3>
            <p className="text-[#F6F1E8]/75">Where physical movement, transportation or delivery of jewellery, materials or documents is required.</p>
          </div>
          <div>
            <h3 className="font-semibold text-[#F6F1E8]">F. Government and Regulatory Authorities</h3>
            <p className="text-[#F6F1E8]/75">Where disclosure is required under applicable laws, lawful requests, tax requirements, court orders or regulatory obligations.</p>
          </div>
        </div>

        <p>
          We aim to limit information shared with third parties to what is reasonably necessary for the relevant purpose.
        </p>
      </LegalSection>

      <LegalSection number="6" title="Consent and Communication Preferences">
        <p>
          Where consent is required, RAZO will seek consent before collecting or using personal information for the relevant purpose.
        </p>
        <p>
          Individuals may withdraw consent for processing that is based on consent by contacting us using the details provided in this Policy.
        </p>
        <p>
          Withdrawal of consent does not affect processing already lawfully carried out before withdrawal. It may also affect our ability to provide certain services where the information is necessary for that service.
        </p>
        <p>
          Customers may request that promotional communications be stopped. Transactional, accounting and legally required communications may continue where necessary.
        </p>
      </LegalSection>

      <LegalSection number="7" title="Data Retention">
        <p>
          RAZO retains personal information only for as long as reasonably necessary for the purpose for which it was collected, or for the period required under applicable laws and regulations.
        </p>
        <p>Different categories of information may have different retention periods. For example:</p>
        <LegalBulletList
          items={[
            'Customer invoices and billing records may be retained for accounting and tax purposes.',
            'Old-gold purchase records may be retained for transaction verification, accounting, fraud prevention and legal compliance.',
            'Supplier purchase and payment records may be retained for business and statutory requirements.',
            'Website enquiry information may be retained for customer service and follow-up purposes.',
            'Technical and security records may be retained for the period necessary to maintain system security.',
          ]}
        />
        <p>
          When personal information is no longer required and there is no legal reason to retain it, we will take reasonable steps to delete or securely dispose of it.
        </p>
      </LegalSection>

      <LegalSection number="8" title="Data Security">
        <p>
          RAZO takes reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, loss or misuse.
        </p>
        <p>Depending on the systems and processes involved, security measures may include:</p>
        <LegalBulletList
          items={[
            'Access restrictions based on employee roles and responsibilities.',
            'Password-protected business systems.',
            'Secure storage of electronic business records.',
            'Restricted access to customer, supplier and financial information.',
            'Backup and recovery procedures.',
            'Staff confidentiality and information-handling practices.',
            'Monitoring and investigation of suspected unauthorised access.',
          ]}
        />
        <p>
          No electronic storage or transmission method can be guaranteed to be completely secure. However, RAZO aims to maintain appropriate safeguards based on the nature of the information and the risks involved.
        </p>
      </LegalSection>

      <LegalSection number="9" title="Customer Rights and Requests">
        <p>Subject to applicable law, individuals may have rights relating to their personal information, including:</p>
        <LegalBulletList
          items={[
            'Requesting information about personal data processed by RAZO.',
            'Requesting correction or updating of inaccurate information.',
            'Requesting erasure of personal information where legally permissible.',
            'Withdrawing consent where processing is based on consent.',
            'Raising a grievance relating to the handling of personal information.',
            'Exercising nomination rights, where applicable under the DPDP Act.',
          ]}
        />
        <p>
          Certain information may need to be retained where required by tax, accounting, audit, fraud-prevention or other legal obligations.
        </p>
        <p>To submit a privacy-related request, individuals may contact RAZO using the details provided below.</p>
      </LegalSection>

      <LegalSection number="10" title="Old Gold Transactions and Identity Verification">
        <p>
          For old-gold purchase transactions, RAZO may conduct reasonable identity and transaction verification where required by applicable law or necessary to prevent fraud and maintain proper transaction records.
        </p>
        <p>
          Any identity information collected will be used only for the stated verification, transaction documentation and legal compliance purposes.
        </p>
        <p>
          RAZO will not collect or retain identity documents or sensitive identity details unnecessarily. Any collection or handling of Aadhaar information, where relevant, will be subject to applicable Aadhaar laws, regulations and permitted verification procedures.
        </p>
      </LegalSection>

      <LegalSection number="11" title="Third-Party Websites">
        <p>
          Our website may contain links to third-party websites, social media platforms or external services.
        </p>
        <p>
          These external websites operate independently and may have their own privacy policies and data-handling practices. RAZO is not responsible for the privacy practices of websites that we do not operate.
        </p>
        <p>
          We encourage visitors to review the privacy policies of external websites before providing their personal information.
        </p>
      </LegalSection>

      <LegalSection number="12" title="Children's Privacy">
        <p>
          Our website and business services are not specifically designed to collect personal information from children.
        </p>
        <p>
          Where personal information relating to a child is required for a lawful business purpose, RAZO will handle it in accordance with applicable legal requirements, including applicable parental or guardian consent requirements.
        </p>
      </LegalSection>

      <LegalSection number="13" title="Changes to This Privacy Policy">
        <p>
          RAZO may update this Privacy Policy from time to time to reflect changes in business operations, website functionality, technology, security practices or applicable laws.
        </p>
        <p>
          The updated version will be published on our website with a revised &ldquo;Last Updated&rdquo; date. Visitors and customers are encouraged to review this page periodically.
        </p>
      </LegalSection>

      <LegalSection number="14" title="Contact and Grievance Redressal">
        <p>
          For questions, privacy requests, correction requests, consent withdrawal or complaints relating to personal information, please contact:
        </p>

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
                <strong className="text-[#E5C99B] font-medium">Registered / Business Address:</strong>{' '}
                {addressText}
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
            <p>
              <strong className="text-[#E5C99B] font-medium">Privacy Contact / Grievance Officer:</strong>{' '}
              Privacy &amp; Compliance Desk, RAZO DIAMONDS LLP
            </p>
          </div>
        </div>

        <p>
          We will review and respond to privacy-related requests in accordance with applicable legal requirements.
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}
