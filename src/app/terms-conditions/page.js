"use client";

import { SITE_URL } from "@/lib/site";

import React from "react";
import { motion } from "framer-motion";

const sections = [
  {
    number: "1",
    title: "Nature of agreement",
    content: `Please read these Terms & Conditions carefully before using this website, which you are accessing at the URL ${SITE_URL}/ (“the Site”). Use of this site constitutes acceptance of the Terms of Use below and your agreement to enter into a legally binding agreement (“Agreement”) with New Grange Limited (“we”/ “us”). We may modify this Agreement at any time, and such modifications shall be effective immediately upon posting of the modified Terms & Conditions. You agree to review the Terms & Conditions periodically to be aware of such modifications and your continued access or use of the Site shall be deemed to be your conclusive acceptance of the modified Terms & Conditions.`,
  },
  {
    number: "2",
    title: "Site ownership",
    content: `The Site is owned and operated by New Grange Limited, a company registered in England and Wales (registered number 00085961) whose registered address is at 7 The Parade, Sudbury Heights Avenue, Greenford, England, UB6 0LZ.`,
  },
  {
    number: "3",
    title: "Copyright",
    content: `All of this Site, including but not limited to graphics, logos, icons, text, images and software (“Content”) is owned by us or our content providers and is protected by UK and international copyright laws. You may use this Site and the Content for non-commercial use only, and may not use the Site or any part of the Content for redistribution, retransmission, publication of any downloaded material, or otherwise reproducing in any medium or format whatever, without our prior written consent.`,
  },
  {
    number: "4",
    title: "Acknowledgement of intellectual property and proprietary rights",
    content: `The “New Grange Limited” & “Haven Care Home Management” logo and business name “New Grange Limited” are our trademarks (the “Marks”). You acknowledge our ownership of the Marks and agree not to display or use in any manner the Marks without our prior permission.

You acknowledge and agree that the Site and the Content contain proprietary and confidential information that is protected by applicable intellectual property and other laws. You further acknowledge and agree that the Content is protected by copyright, database rights, trademarks, service marks, patents or other proprietary rights and laws.`,
  },
  {
    number: "5",
    title: "Links",
    content: `We may provide links to other websites or resources. Because we have no control over such sites and resources, you acknowledge and agree that we are not responsible for the availability of such external sites or resources, and do not endorse and are not responsible or liable for any content, advertising, products, or other materials on or available from such sites or resources.

You further acknowledge and agree that we shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with use of or reliance on any such content, goods or services that may be available on or through any such site or resource.`,
  },
  {
    number: "6",
    title: "Disclaimer and liability",
    content: `This Site is provided on an “as is” basis. We make no representations or warranties of any kind express or implied, as to the operation of this site or the information, content materials or products included on this site. You agree that your use of this Site is at your sole risk.

To the full extent permissible by applicable law, we disclaim all warranties, express or implied including but not limited to implied warranties of merchantability or fitness for a particular purpose.

We do not warrant that this Site, its servers or e-mail sent from this site are free from viruses or other harmful components.

We will not be liable for any damages of any kind arising from the use of this Site, including but not limited to damages for consequential loss. This exclusion of liability will not apply to any damages arising from death or personal injury caused by our negligence or that of our employees or agents.`,
  },
  {
    number: "7",
    title: "Indemnity",
    content: `You agree to indemnify us against all loss and damage, howsoever caused, resulting from any breach of this Agreement by you.`,
  },
  {
    number: "8",
    title: "Applicable law",
    content: `This Agreement shall be subject to English law and the non-exclusive jurisdiction of the English Courts.

If you have any questions regarding this Agreement, please contact us.`,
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
            and accessing the services provided by New Grange.
          </p>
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
                <span className="text-2xl font-medium text-purple-700 pt-1 min-w-fit">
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
            If you require any further clarification regarding these Terms &
            Conditions, please contact New Grange directly and our team
            will be happy to assist you.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
