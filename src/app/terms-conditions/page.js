"use client";

import { COMPANY, CQC, EMAIL, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

import React from "react";
import { motion } from "framer-motion";

// Wording supplied by The New Grange ("Website Terms & Conditions", last updated 21 December 2026).
const LAST_UPDATED = "21 December 2026";

const sections = [
  {
    number: "1",
    title: "Nature of agreement",
    content: `These Terms & Conditions govern your use of The New Grange Dementia Care Home website (the “Site”). By using the Site, you agree to comply with these terms and enter into an agreement (the “Agreement”) with The New Grange Care Home Limited (“we”, “us” or “our”), to the extent permitted by law.

We may modify this Agreement from time to time. Changes will take effect when posted on the Site and apply to subsequent use. Please review these Terms & Conditions periodically. Continued use of the Site is subject to the updated terms. These terms do not amend an existing residential care agreement or limit any statutory rights.`,
  },
  {
    number: "2",
    title: "Site ownership",
    content: `The Site is owned and operated by The New Grange Care Home Limited, a company registered in England and Wales under company number ${COMPANY.number}. Our registered office is at ${COMPANY.office}. We are part of the Haven Care Home Management Group.

Our care home is located at 10–16 Homefield Road, Worthing, West Sussex, BN11 2HZ.`,
  },
  {
    number: "3",
    title: "Copyright",
    content: `The Site, including its graphics, logos, icons, text, images and software (the “Content”), is owned by us or our content providers and is protected by UK and international copyright laws. You may view, download or print the Content for personal, non-commercial use. You must not redistribute, retransmit, publish or reproduce the Content in any medium or format without our prior written permission or the permission of the relevant rights holder, except as permitted by law.`,
  },
  {
    number: "4",
    title: "Acknowledgement of intellectual property and proprietary rights",
    content: `The New Grange Care Home Limited and Haven Care Home Management names, logos and associated branding (the “Marks”) are proprietary to the relevant rights holders. You acknowledge those rights and agree not to display or use the Marks without prior permission, except as permitted by law.

You acknowledge that the Site and its Content may contain proprietary information protected by applicable intellectual property laws, including copyright, database rights, trademarks, service marks, patents and other proprietary rights. Nothing in these terms transfers ownership of those rights to you.`,
  },
  {
    number: "5",
    title: "Links",
    content: `The Site may provide links to other websites or resources, including the CQC, NHS, dementia support organisations, local authorities, Carewise, care directories and other homes within the Haven Care Home Management Group. These links are provided for information and convenience.

As we do not control external websites or resources, we do not endorse or accept responsibility for their availability, content, advertising, products, services or privacy practices. To the extent permitted by law, we are not liable for loss or damage arising from reliance on third-party content, goods or services. This does not exclude liability for our own acts or omissions where the law provides otherwise.`,
  },
  {
    number: "6",
    title: "Disclaimer and liability",
    content: `The Site is provided on an “as is” basis. We take reasonable care to ensure that the Site and its information are accurate and up to date, but cannot guarantee that the Site will be uninterrupted, error-free or suitable for every individual purpose.

To the extent permitted by applicable law, we disclaim warranties concerning the operation of the Site and the information, content, materials or products included on it, including implied warranties of satisfactory quality, merchantability or fitness for a particular purpose, where those warranties may lawfully be excluded.

We take reasonable measures to maintain website security, but cannot guarantee that the Site, its servers or emails sent from the Site will be free from viruses or other harmful components.

To the extent permitted by law, we will not be liable for loss arising from use of the Site that is not reasonably foreseeable or attributable to a breach of our obligations. Nothing in these Terms & Conditions excludes or restricts liability for death or personal injury caused by negligence, fraud or fraudulent misrepresentation, or any liability that cannot lawfully be excluded or restricted. Nothing affects your statutory rights, our regulatory obligations or our duty of care to residents.`,
  },
  {
    number: "7",
    title: "Indemnity",
    content: `To the extent permitted by law, you agree to indemnify us against reasonable, foreseeable loss or damage directly resulting from your unlawful misuse of the Site or material breach of this Agreement for which you are legally responsible. This does not make you responsible for losses caused by our own negligence, wrongdoing or breach of duty, and does not limit your statutory consumer rights.`,
  },
  {
    number: "8",
    title: "Applicable law",
    content: `This Agreement is governed by the laws of England and Wales and is subject to the non-exclusive jurisdiction of the courts of England and Wales, without prejudice to applicable statutory consumer rights.`,
  },
  {
    number: "9",
    title: "Our care services and accuracy of information",
    content: (
      <>
        {`The New Grange provides specialist residential dementia care in a warm, supportive environment. We promote dignity, independence, wellbeing, choice and person-centred care.

We are registered with and regulated by the Care Quality Commission (CQC). Our registration details and inspection reports are available on the `}
        <a href={CQC.url} target="_blank" rel="noopener noreferrer" className="text-purple-700 underline">
          CQC website
        </a>
        {`.

Room availability, care fees, funding arrangements, facilities, visiting arrangements, recruitment opportunities, activities and menus may change. Photographs, example menus and activity programmes illustrate life at The New Grange and may not reflect current arrangements. Please contact us for up-to-date information.`}
      </>
    ),
  },
  {
    number: "10",
    title: "Enquiries, referrals and admissions",
    content: `Submitting an enquiry, arranging a visit or making a referral through the Site does not guarantee admission or reserve a room. Admission is subject to a care needs assessment, confirmation that we can safely meet those needs, suitable room availability, agreement of fees and funding arrangements, and completion of relevant admission documentation.`,
  },
  {
    number: "11",
    title: "Care fees and contractual arrangements",
    content: `Indicative fees should be read alongside details of included services and any applicable additional charges. We will provide prospective residents and representatives with clear information about fees, funding and contractual arrangements in good time before they make a commitment. Individual fees will be confirmed following assessment and before an offer is accepted.

These Website Terms & Conditions are separate from any residential care agreement and do not override the contractual or statutory rights of residents.`,
  },
  {
    number: "12",
    title: "Photographs and resident privacy",
    content: `We respect the privacy and dignity of residents, families and employees. Photographs and videos will be used in accordance with applicable data protection legislation, appropriate authorisation and safeguarding considerations. Where capacity is in question, we will consider the person’s rights, wishes, dignity and the applicable legal requirements. Visitors must not reproduce or redistribute identifiable images of residents without appropriate permission.`,
  },
  {
    number: "13",
    title: "Privacy and data protection",
    content: `We are committed to protecting personal information. Information provided through website enquiries and referrals will be handled in accordance with applicable data protection legislation, including the UK GDPR and Data Protection Act 2018, as amended. Further details are set out in our Privacy Policy.

Please do not submit confidential medical information or other sensitive personal information through general enquiry forms. Contact our team to arrange a secure method of communication.`,
  },
  {
    number: "14",
    title: "Cookies",
    content: `The Site may use cookies and similar technologies for functionality, security and improvements. Where required by law, we will seek consent or provide the relevant means to object. Our Cookie Policy explains the technologies used, their purpose and how to manage preferences.`,
  },
  {
    number: "15",
    title: "Medical and professional advice",
    content: `Information on the Site is general guidance and is not a substitute for individual medical, legal, financial or other professional advice. Please contact an appropriately qualified professional for individual advice. Website forms must not be used to request emergency medical assistance.`,
  },
  {
    number: "16",
    title: "Acceptable use of the Site",
    content: `You must use the Site lawfully and responsibly. You must not attempt unauthorised access, introduce malicious software, submit fraudulent or abusive communications, infringe privacy or intellectual property rights, or interfere with the security or operation of the Site. We may take reasonable and lawful action to protect the Site and its users from misuse.`,
  },
  {
    number: "17",
    title: "Website availability and accessibility",
    content: `We aim to provide a secure, accessible and reliable website, although interruptions may occur due to maintenance or technical difficulties. We welcome visitors with dementia, disabilities, visual impairments and additional communication needs. If you experience difficulty accessing information or require an alternative format, please contact us so we can assist.`,
  },
  {
    number: "18",
    title: "Feedback, concerns and complaints",
    content: `We welcome feedback from residents, relatives, representatives, professionals and visitors. Please contact the Registered Manager if you have concerns about the website, our services or care. Our Complaints Policy is available on request. Nothing in these terms restricts your right to raise concerns with relevant external organisations or regulators.`,
  },
  {
    number: "19",
    title: "Contact us",
    content: (
      <>
        {`If you have questions or require clarification about these Terms & Conditions, please contact The New Grange directly. Our team will be happy to assist you.

The New Grange Dementia Care Home
10–16 Homefield Road, Worthing, West Sussex, BN11 2HZ
Telephone: `}
        <a href={PHONE_HREF} className="text-purple-700 underline">{PHONE_DISPLAY}</a>
        {`
Email: `}
        <a href={`mailto:${EMAIL}`} className="text-purple-700 underline break-all">{EMAIL}</a>
        {`
Registered Manager: Emmeline Ronney`}
      </>
    ),
  },
];

export default function TermsConditionsPage() {
  return (
    <section className="relative overflow-hidden pt-20 xl:pt-44 px-4 sm:px-6 lg:px-10">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-200/20 blur-3xl rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-200/20 blur-3xl rounded-full" />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          {/* <span className="inline-flex rounded-full border border-purple-200 bg-white/70 px-4 py-2 text-sm font-medium text-purple-700 backdrop-blur-md">
            Legal Information
          </span> */}

          <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-[#1f1f1f] leading-tight">
            Terms & Conditions
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-[#666] max-w-2xl">
            Please read the following terms carefully before using this website
            and accessing information about the services provided by The New
            Grange.
          </p>
          <p className="mt-3 text-sm text-[#888]">Last updated: {LAST_UPDATED}</p>
        </motion.div>

        {/* Terms Content */}
        <div className="space-y-16">
          {sections.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Divider */}
              {index !== 0 && (
                <div className="absolute -top-8 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#ddd] to-transparent" />
              )}

              {/* Title */}
              <div className="flex items-start gap-5">
                <span className="w-10 shrink-0 text-2xl font-medium text-purple-700 pt-1">
                  {item.number}.
                </span>

                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-semibold text-[#1f1f1f] leading-tight">
                    {item.title}
                  </h2>

                  <p className="mt-6 whitespace-pre-line text-[18px] leading-8 text-[#363636]">
                    {item.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-24 pt-10 border-t border-[#ddd]"
        >
          <p className="text-[#666] leading-relaxed text-base">
            {COMPANY.name}, part of Haven Care Home Management. Registered in
            England and Wales, company number {COMPANY.number}. Registered
            office: {COMPANY.office}.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
