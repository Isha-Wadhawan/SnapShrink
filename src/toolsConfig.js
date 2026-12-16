export const TOOLS_CONFIG = [
 
 //PDF MERGE SPLI

 {
    slug: 'pdf-merge',
    category: 'PDF Tools',
    title: 'Merge PDF Files',
    subtitle: 'Combine multiple PDF documents into a single file locally in your browser.',
    engine: 'pdf-merge',
    accept: 'application/pdf',
    defaultKB: null,
    defaultQuality: null,
    steps: [
      'Click "Select File or Drop Here" and choose two or more PDF files.',
      'Check the file order so pages combine the way you want.',
      'Click "Merge PDFs Now" to preview and download the combined PDF.'
    ],
    useCases: [
      { portal: 'Job & Application Portals', recommendedSize: 'Under 2MB', format: 'PDF' },
      { portal: 'Multi-Page Assignments & Forms', recommendedSize: 'Under 5MB', format: 'PDF' },
      { portal: 'Email Attachments', recommendedSize: 'Under 10MB', format: 'PDF' }
    ],
    guide: 'Merge multiple PDF files into one clean document directly in your browser using PDF-Lib—with zero server uploads.',
    faqs: [
      {
        q: 'Does this upload my PDFs to a server?',
        a: 'No. Merging runs locally inside your browser.'
      },
      {
        q: 'In what order are the PDFs combined?',
        a: 'Files are merged in the order they appear in your selected list.'
      }
    ]
  },
  {
    slug: 'pdf-split',
    category: 'PDF Tools',
    title: 'Split PDF by Ranges',
    subtitle: 'Extract specific pages or ranges from a PDF into separate files locally.',
    engine: 'pdf-split',
    accept: 'application/pdf',
    defaultKB: null,
    defaultQuality: null,
    steps: [
      'Click "Select File or Drop Here" and choose your PDF file.',
      'Enter 1-based page numbers or ranges (for example: 1-3, 5, 7-9).',
      'Click "Split PDF Now" to preview and download each split PDF part.'
    ],
    useCases: [
      { portal: 'Exam & Form Submissions', recommendedSize: 'Under 1MB', format: 'PDF' },
      { portal: 'Extracting Specific Chapters or Pages', recommendedSize: 'Varies by pages', format: 'PDF' },
      { portal: 'Sharing Single Sections', recommendedSize: 'Under 2MB', format: 'PDF' }
    ],
    guide: 'Split a PDF into separate page-range documents directly in your browser using PDF-Lib—with zero server uploads.',
    faqs: [
      {
        q: 'How do I format page ranges?',
        a: 'Use 1-based numbers separated by commas, such as 1-2, 4 or 1, 3-5.'
      },
      {
        q: 'Does splitting modify my original PDF file?',
        a: 'No. Your original file stays untouched and new split PDFs are generated locally.'
      }
    ]
  },
  {
    slug: 'pdf-reorder',
    category: 'PDF Tools',
    title: 'Reorder PDF Pages',
    subtitle: 'Drag and drop or remove pages in a PDF document locally in your browser.',
    engine: 'pdf-reorder',
    accept: 'application/pdf',
    defaultKB: null,
    defaultQuality: null,
    steps: [
      'Click "Select File or Drop Here" and choose your PDF file.',
      'Drag and drop page thumbnails into your desired order (or click Remove on pages you want to drop).',
      'Click "Apply Order & Preview PDF" to inspect and download the updated PDF.'
    ],
    useCases: [
      { portal: 'Fixing Scanned Page Order', recommendedSize: 'Under 2MB', format: 'PDF' },
      { portal: 'Removing Unwanted Pages', recommendedSize: 'Under 2MB', format: 'PDF' },
      { portal: 'Document Preparation', recommendedSize: 'Under 5MB', format: 'PDF' }
    ],
    guide: 'Reorder or remove pages in a PDF directly in your browser using PDF-Lib—with zero server uploads.',
    faqs: [
      {
        q: 'How do I rearrange pages?',
        a: 'Drag any page card and drop it into its new position, then click "Apply Order & Preview PDF".'
      },
      {
        q: 'Are my files uploaded anywhere?',
        a: 'No. All page reordering happens locally in your browser.'
      }
    ]
  },
 
  // --- IMAGE TOOLS (9) ---

  {
    slug: 'jpg-to-pdf',
    category: 'PDF Tools',
    title: 'Convert JPG to PDF',
    subtitle: 'Convert a JPG or JPEG photo into a clean, ready-to-upload PDF document locally.',
    engine: 'image-to-pdf',
    accept: 'image/jpeg,image/jpg,image/png',
    defaultKB: 300,
    defaultQuality: 0.75,
    steps: [
      'Click "Select File or Drop Here" and choose your JPG or JPEG image.',
      'Adjust the clarity slider if you want a lighter or sharper PDF.',
      'Click "Convert JPG to PDF Now" and download your PDF file.'
    ],
    useCases: [
      { portal: 'Job & Application Portals', recommendedSize: 'Under 500KB', format: 'PDF' },
      { portal: 'Scanned Photo to Document', recommendedSize: '100KB – 300KB', format: 'PDF' },
      { portal: 'Email Attachments', recommendedSize: 'Under 2MB', format: 'PDF' }
    ],
    guide: 'Convert JPG or JPEG images into a standard PDF document directly in your browser using PDF-Lib—with zero server uploads.',
    faqs: [
      {
        q: 'Does this upload my JPG to a server?',
        a: 'No. Everything runs locally inside your browser.'
      },
      {
        q: 'What file format will I get after clicking convert?',
        a: 'You get a downloadable .pdf file named after your uploaded image.'
      }
    ]
  },
  {
    slug: 'compress-jpg',
    category: 'Image Tools',
    title: 'Compress JPG / JPEG Online',
    subtitle: 'Reduce JPG & JPEG photo file size instantly without losing visual sharpness.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg',
    defaultKB: 150,
    steps: [
      'Click "Select File or Drop Here" and choose your JPG or JPEG photo from your phone or computer.',
      'Pick a target KB preset (10KB, 20KB, 50KB, 100KB, or 200KB) or adjust the clarity slider.',
      'Click "Compress JPG / JPEG Online Now" and download your optimized photo immediately.'
    ],
    useCases: [
      { portal: 'Email & WhatsApp Sharing', recommendedSize: '150KB – 300KB', format: 'JPG / JPEG' },
      { portal: 'Blog & E-Commerce Thumbnails', recommendedSize: '80KB – 150KB', format: 'JPG / WebP' },
      { portal: 'Online Portal Attachments', recommendedSize: '50KB – 100KB', format: 'JPG / JPEG' }
    ],
    guide: 'High-resolution smartphone cameras routinely capture 4MB to 8MB JPEG images that slow down websites and fail strict form upload checks. SnapShrink uses client-side HTML5 Canvas and Web Worker compression to strip redundant EXIF metadata and optimize chroma encoding directly inside your browser—preserving crisp edges and natural skin tones while cutting file weight by up to 85%.',
    faqs: [
      {
        q: 'Are my JPG photos uploaded to a server?',
        a: 'No. All compression happens 100% locally inside your web browser using JavaScript Web Workers. Your photos never leave your device.'
      },
      {
        q: 'Will compressing a JPEG make my text or face blurry?',
        a: 'No. By keeping clarity between 65% and 85%, SnapShrink removes invisible color redundancy while keeping facial features and printed text sharp.'
      }
    ]
  },
  {
    slug: 'compress-image-to-10kb',
    category: 'Image Tools',
    title: 'Compress Image Under 10KB',
    subtitle: 'Ultra-light 10KB signature & thumb impression compressor for strict exam portals.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg,image/png',
    defaultKB: 10,
    steps: [
      'Crop tightly around your signature or thumb impression on white paper.',
      'Upload the image here—the 10KB preset is pre-selected automatically.',
      'Click Compress and download your sub-10KB JPEG file.'
    ],
    useCases: [
      { portal: 'Railway RRB & State PSC Signature', recommendedSize: '10KB – 20KB', format: 'JPG / JPEG' },
      { portal: 'NTA Thumb Impression / Signature', recommendedSize: '4KB – 30KB', format: 'JPG / JPEG' },
      { portal: 'Micro-Icon & Avatar Uploads', recommendedSize: 'Under 10KB', format: 'JPG' }
    ],
    guide: 'Several Indian railway, state recruitment, and entrance portals enforce a strict 10KB ceiling for scanned signatures and left-thumb impressions. SnapShrink downscales pixel dimensions cleanly and optimizes JPEG quantization locally so your signature remains dark and legible below 10KB.',
    faqs: [
      {
        q: 'How do I keep a 10KB signature sharp?',
        a: 'Use a dark black pen on bright white paper and crop out all empty white margins before compressing.'
      }
    ]
  },
  {
    slug: 'compress-image-to-20kb',
    category: 'Image Tools',
    title: 'Compress Image Under 20KB',
    subtitle: 'Exact 20KB signature & thumb impression compressor for SSC, IBPS, UPSC & NTA forms.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg,image/png',
    defaultKB: 20,
    steps: [
      'Crop your scanned signature on white paper cleanly before uploading.',
      'Upload the image here—the 20KB preset is pre-selected automatically.',
      'Download the compressed JPEG and verify the file size is between 10KB and 20KB.'
    ],
    useCases: [
      { portal: 'SSC CGL / CHSL Signature', recommendedSize: '10KB – 20KB', format: 'JPEG (4.0cm × 2.0cm)' },
      { portal: 'IBPS PO / Clerk Signature', recommendedSize: '10KB – 20KB', format: 'JPG / JPEG' },
      { portal: 'NTA JEE / NEET / CUET Signature', recommendedSize: '4KB – 30KB', format: 'JPG / JPEG' }
    ],
    guide: 'Indian recruitment and entrance examination portals enforce strict 10KB to 20KB limits on candidate signatures and left-thumb impressions. Standard phone photos exceed 2MB and get rejected immediately. SnapShrink calibrates pixel dimensions and JPEG quantization in one click so your signature stays crisp, dark, and strictly under 20KB.',
    faqs: [
      {
        q: 'How do I make sure my signature stays readable under 20KB?',
        a: 'Sign with a black ballpoint or gel pen on plain white paper, crop tightly around the signature, and use our 20KB preset at 70% clarity.'
      },
      {
        q: 'Can I convert a PNG signature to a 20KB JPG here?',
        a: 'Yes! Upload your PNG signature and SnapShrink automatically converts it into a clean, white-background JPEG under 20KB.'
      }
    ]
  },
  {
    slug: 'compress-image-to-30kb',
    category: 'Image Tools',
    title: 'Compress Image Under 30KB',
    subtitle: 'Exact 30KB photo & signature optimizer for NTA JEE, NEET, CUET & university forms.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg,image/png',
    defaultKB: 30,
    steps: [
      'Select your scanned photograph or signature image.',
      'Keep the pre-selected 30KB target preset.',
      'Click Compress and download your portal-ready JPEG.'
    ],
    useCases: [
      { portal: 'NTA JEE Main / NEET / CUET Signature', recommendedSize: '4KB – 30KB', format: 'JPG / JPEG' },
      { portal: 'University & College Admission Forms', recommendedSize: '15KB – 30KB', format: 'JPG / JPEG' }
    ],
    guide: 'National Testing Agency (NTA) portals and university admission forms frequently specify a 30KB upper limit for signatures and secondary photo uploads. SnapShrink hits the 20KB–30KB sweet spot automatically inside your browser.',
    faqs: [
      {
        q: 'Will my 30KB file pass NTA portal validation?',
        a: 'Yes, it outputs a standard .jpg file strictly below 30KB with intact aspect ratio.'
      }
    ]
  },
  {
    slug: 'compress-image-to-50kb',
    category: 'Image Tools',
    title: 'Compress Image Under 50KB',
    subtitle: 'Shrink passport-size photos under 50KB for online job & exam applications.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg,image/png',
    defaultKB: 50,
    steps: [
      'Select your passport-size photograph from your gallery or desktop.',
      'Keep the pre-selected 50KB target preset (ideal for 20KB–50KB form rules).',
      'Click Compress and save your form-ready JPEG photo.'
    ],
    useCases: [
      { portal: 'SSC & Railway RRB Photo', recommendedSize: '20KB – 50KB', format: 'JPEG (3.5cm × 4.5cm)' },
      { portal: 'IBPS & SBI Banking Forms', recommendedSize: '20KB – 50KB', format: 'JPG / JPEG' },
      { portal: 'State PSC & University Admissions', recommendedSize: '20KB – 50KB', format: 'JPG / JPEG' }
    ],
    guide: 'Almost every competitive exam and government job portal in India requires candidate photographs between 20KB and 50KB. Studio soft-copies are typically 1.5MB to 3MB. SnapShrink shrinks your passport photograph to under 50KB locally in milliseconds without distorting facial proportions.',
    faqs: [
      {
        q: 'Does this tool change the aspect ratio of my passport photo?',
        a: 'No. SnapShrink preserves your original photo aspect ratio while scaling down excessive megapixel dimensions so your face is never stretched.'
      },
      {
        q: 'What if the portal asks for a size between 20KB and 50KB?',
        a: 'Our 50KB preset typically outputs files between 32KB and 48KB—fitting comfortably inside the 20KB–50KB acceptance window.'
      }
    ]
  },
  {
    slug: 'compress-image-to-100kb',
    category: 'Image Tools',
    title: 'Compress Image Under 100KB',
    subtitle: 'Fast 100KB photo & ID proof reducer for KYC portals and online applications.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg,image/png,image/webp',
    defaultKB: 100,
    steps: [
      'Drop your ID scan, postcard photo, or certificate image into the upload box.',
      'Verify the 100KB preset is active and click Compress.',
      'Download your crisp sub-100KB JPEG file.'
    ],
    useCases: [
      { portal: 'Postcard Size Photo (NEET/NTA)', recommendedSize: '10KB – 200KB', format: 'JPG / JPEG' },
      { portal: 'DigiLocker & KYC ID Uploads', recommendedSize: '50KB – 100KB', format: 'JPG / JPEG' },
      { portal: 'Resume & Profile Avatars', recommendedSize: '40KB – 100KB', format: 'JPG / PNG' }
    ],
    guide: 'When uploading scanned Aadhaar cards, PAN cards, or postcard-sized exam photographs, 100KB is the sweet spot between high legibility and fast portal uploads. SnapShrink reduces multi-megabyte camera captures under 100KB right inside your browser.',
    faqs: [
      {
        q: 'Is it safe to compress my Aadhaar or PAN photo here?',
        a: 'Yes. Because SnapShrink has zero backend file servers, your sensitive ID documents stay strictly inside your own device memory.'
      }
    ]
  },
  {
    slug: 'compress-png',
    category: 'Image Tools',
    title: 'Compress PNG Image Online',
    subtitle: 'Shrink heavy PNG screenshots and graphics while preserving visual clarity.',
    engine: 'image',
    accept: 'image/png',
    defaultKB: 200,
    steps: [
      'Select any large PNG screenshot or graphic export.',
      'Choose your desired target size (100KB, 200KB, or 500KB).',
      'Click Compress and download the optimized file.'
    ],
    useCases: [
      { portal: 'Website & App Screenshots', recommendedSize: '100KB – 250KB', format: 'PNG / JPG' },
      { portal: 'Presentation Slides & Docs', recommendedSize: '150KB – 300KB', format: 'PNG / JPG' }
    ],
    guide: 'Desktop and mobile screenshots saved in uncompressed PNG format easily consume 2MB–5MB per image. SnapShrink compresses oversized PNGs rapidly so you can attach them to bug reports, assignments, and websites without hitting attachment caps.',
    faqs: [
      {
        q: 'How much smaller will my PNG screenshot get?',
        a: 'Most desktop screenshots shrink by 70% to 85% while keeping UI text and icons completely readable.'
      }
    ]
  },
  {
    slug: 'passport-photo-resizer',
    category: 'Image Tools',
    title: 'Passport Photo & Signature Compressor',
    subtitle: 'Optimize dimensions & file size (20KB–50KB) for official application portals.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg,image/png',
    defaultKB: 45,
    steps: [
      'Upload your passport photograph or scanned signature.',
      'Select 20KB for signatures or 50KB for passport photos.',
      'Download the portal-ready JPEG file.'
    ],
    useCases: [
      { portal: 'UPSC Civil Services Portal', recommendedSize: '20KB – 300KB', format: 'JPG (350×350 px min)' },
      { portal: 'SSC & IBPS Applications', recommendedSize: '20KB – 50KB', format: 'JPG / JPEG' }
    ],
    guide: 'Designed specifically for students and job seekers applying to central and state examinations. Instead of installing bulky desktop software, optimize both your passport photo and signature in seconds from any mobile or laptop browser.',
    faqs: [
      {
        q: 'Can I use this on my Android or iPhone browser?',
        a: 'Yes, SnapShrink is fully mobile-responsive and works smoothly in Chrome, Safari, and Edge.'
      }
    ]
  },
  {
    slug: 'convert-image-format',
    category: 'Image Tools',
    title: 'WebP / PNG to Compressed JPG',
    subtitle: 'Convert modern WebP or heavy PNG files into lightweight, universally accepted JPGs.',
    engine: 'image',
    accept: 'image/webp,image/png,image/jpeg',
    defaultKB: 120,
    steps: [
      'Select any .webp, .png, or .jpeg file from your device.',
      'Adjust the target KB limit if needed.',
      'Download a clean, universally compatible .jpg file.'
    ],
    useCases: [
      { portal: 'Government & University Portals', recommendedSize: '50KB – 200KB', format: 'Strict .JPG' },
      { portal: 'Legacy Software & MS Word', recommendedSize: '100KB – 500KB', format: '.JPG' }
    ],
    guide: 'Many web downloads save in Google’s .webp format, which older exam portals and document editors refuse to accept. SnapShrink converts WebP and PNG files into standard compressed JPEG images in one local step.',
    faqs: [
      {
        q: 'Why do portals reject WebP images?',
        a: 'Many older form validation scripts only check for .jpg or .jpeg extensions. Converting to JPG solves upload errors immediately.'
      }
    ]
  },

  // --- PDF TOOLS (8) ---
  {
    slug: 'compress-pdf',
    category: 'PDF Tools',
    title: 'Compress PDF Online Free',
    subtitle: 'Reduce PDF file size locally in your browser—100% private, zero uploads.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.65,
    steps: [
      'Click "Select File or Drop Here" to load your PDF document.',
      'Set the clarity slider (60%–75% is recommended for crisp text).',
      'Click "Compress PDF Online Free Now" and download your smaller PDF.'
    ],
    useCases: [
      { portal: 'Job & Internship Portals', recommendedSize: 'Under 500KB', format: 'PDF' },
      { portal: 'College Assignments & Notes', recommendedSize: 'Under 2MB', format: 'PDF' },
      { portal: 'Email Attachments', recommendedSize: 'Under 5MB', format: 'PDF' }
    ],
    guide: 'Scanned PDFs and exported presentations often contain bloated embedded images that push file sizes past upload limits. SnapShrink renders each PDF page locally using PDF.js and rebuilds a streamlined document with PDF-Lib—keeping your confidential documents completely private.',
    faqs: [
      {
        q: 'Is there a page limit for PDF compression?',
        a: 'Because processing runs on your own device CPU/RAM, there are no artificial server limits. Most 1 to 30 page PDFs compress within seconds.'
      },
      {
        q: 'Are my PDFs stored anywhere after I close the tab?',
        a: 'Never. Nothing is transmitted over the internet; closing or refreshing the tab clears memory completely.'
      }
    ]
  },
  {
    slug: 'compress-pdf-to-50kb',
    category: 'PDF Tools',
    title: 'Compress PDF Under 50KB',
    subtitle: 'Ultra-compact PDF reducer for single-page certificates & strict 50KB portals.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.35,
    steps: [
      'Upload your 1-page certificate, receipt, or ID document PDF.',
      'Use the pre-calibrated 35% clarity setting (or adjust slightly if needed).',
      'Download your lightweight PDF under 50KB.'
    ],
    useCases: [
      { portal: 'State Scholarship & E-District Portals', recommendedSize: 'Under 50KB – 100KB', format: 'PDF' },
      { portal: 'Single-Page Fee Receipts', recommendedSize: 'Under 50KB', format: 'PDF' }
    ],
    guide: 'Several state scholarship and municipal portals restrict single-page PDF uploads to 50KB. SnapShrink optimizes embedded page bitmaps locally so your document fits inside ultra-tight 50KB limits.',
    faqs: [
      {
        q: 'Is 50KB PDF compression best for 1-page documents?',
        a: 'Yes, 50KB works best for single-page certificates, receipts, and ID cards.'
      }
    ]
  },
  {
    slug: 'compress-pdf-to-100kb',
    category: 'PDF Tools',
    title: 'Compress PDF Under 100KB',
    subtitle: 'Shrink single-page certificates, admit cards & IDs below 100KB.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.45,
    steps: [
      'Upload your 1-page caste certificate, income certificate, or mark sheet PDF.',
      'Keep the pre-tuned 45% clarity setting (or adjust slightly if needed).',
      'Download your compressed sub-100KB PDF.'
    ],
    useCases: [
      { portal: 'Scholarship & E-District Portals', recommendedSize: 'Under 100KB', format: 'PDF' },
      { portal: 'Single-Page KYC & Certificates', recommendedSize: '50KB – 100KB', format: 'PDF' }
    ],
    guide: 'State scholarship portals, e-District services, and recruitment websites frequently cap single-page PDF uploads at 100KB. SnapShrink optimizes embedded page rasterization so your certificate stays legible while fitting under the 100KB ceiling.',
    faqs: [
      {
        q: 'What if my 1-page PDF is still slightly above 100KB?',
        a: 'Lower the Clarity slider to 30%–35% and click Compress again to reduce the file weight further.'
      }
    ]
  },
  {
    slug: 'compress-pdf-to-200kb',
    category: 'PDF Tools',
    title: 'Compress PDF Under 200KB / 300KB',
    subtitle: 'Optimize mark sheets, resumes, and multi-page forms under 200KB–300KB.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.6,
    steps: [
      'Select your resume, degree PDF, or 10th/12th mark sheet.',
      'Use the default 60% clarity preset for balanced sharpness.',
      'Download your lightweight PDF ready for portal submission.'
    ],
    useCases: [
      { portal: 'UPSC / State PSC Document Upload', recommendedSize: 'Under 300KB', format: 'PDF' },
      { portal: 'ATS Resume Submissions', recommendedSize: '100KB – 250KB', format: 'PDF' }
    ],
    guide: 'A 300KB ceiling is standard across UPSC, state service commissions, and university admission portals for academic certificates. SnapShrink reduces multi-megabyte scans under 200KB–300KB while preserving small font readability.',
    faqs: [
      {
        q: 'Will seals and signatures on my mark sheet remain clear?',
        a: 'Yes, at 60% clarity, official stamps, roll numbers, and subject grades remain clearly readable.'
      }
    ]
  },
  {
    slug: 'compress-pdf-to-500kb',
    category: 'PDF Tools',
    title: 'Compress PDF Under 500KB',
    subtitle: 'Shrink multi-page applications, resumes & KYC packets below 500KB.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.7,
    steps: [
      'Upload your 2 to 6 page PDF document.',
      'Keep the default 70% clarity preset for sharp text and stamps.',
      'Download your compressed sub-500KB PDF.'
    ],
    useCases: [
      { portal: 'College & Counselling Document Packets', recommendedSize: 'Under 500KB', format: 'PDF' },
      { portal: 'HR Onboarding & KYC Forms', recommendedSize: '200KB – 500KB', format: 'PDF' }
    ],
    guide: 'Counselling portals (JoSAA, CSAB, MCC) and corporate HR onboarding forms typically cap multi-page document uploads at 500KB. SnapShrink reduces multi-page scans comfortably below 500KB with high clarity.',
    faqs: [
      {
        q: 'How many pages can fit under 500KB?',
        a: 'Typically 3 to 6 scanned pages fit easily under 500KB at 65%–70% clarity.'
      }
    ]
  },
  {
    slug: 'compress-pdf-to-1mb',
    category: 'PDF Tools',
    title: 'Compress PDF Under 1MB',
    subtitle: 'Reduce heavy multi-page PDFs and project reports below 1MB for email & portals.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.75,
    steps: [
      'Upload your multi-page report, portfolio, or bank statement PDF.',
      'Keep clarity at 75% for high-definition diagrams and charts.',
      'Download your sub-1MB PDF.'
    ],
    useCases: [
      { portal: 'Loan & Visa Financial Statements', recommendedSize: 'Under 1MB – 2MB', format: 'PDF' },
      { portal: 'Academic Project Reports', recommendedSize: 'Under 1MB', format: 'PDF' }
    ],
    guide: 'Multi-page PDFs exported from Canva, Word, or mobile scanner apps can balloon to 10MB+. Compress them under 1MB effortlessly while maintaining crisp charts and typography.',
    faqs: [
      {
        q: 'Can I compress a 10-page PDF under 1MB?',
        a: 'Yes. Set clarity between 55% and 70% to fit 8–15 pages comfortably below 1MB.'
      }
    ]
  },
  {
    slug: 'compress-scanned-pdf',
    category: 'PDF Tools',
    title: 'Scanned PDF & Marksheet Optimizer',
    subtitle: 'Shrink mobile-scanned PDFs by up to 80% while keeping text legible.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.55,
    steps: [
      'Select the oversized PDF created by your phone scanner app.',
      'Click Compress to re-encode raw camera bitmaps efficiently.',
      'Download the streamlined PDF.'
    ],
    useCases: [
      { portal: 'CamScanner / Adobe Scan Exports', recommendedSize: '100KB – 500KB', format: 'PDF' }
    ],
    guide: 'Phone scanning apps often embed uncompressed 12-megapixel camera frames inside every PDF page. SnapShrink normalizes page resolution and JPEG compression locally to cut file bloat by up to 80%.',
    faqs: [
      {
        q: 'Does this work on color scans as well as black-and-white scans?',
        a: 'Yes, full color stamps, photos, and signatures are preserved.'
      }
    ]
  },

  // --- BATCH & UTILITIES (4) ---
  {
    slug: 'png-to-pdf',
    category: 'Batch & Utilities',
    title: 'PNG Screenshot to Compressed PDF',
    subtitle: 'Convert mobile or desktop PNG screenshots into a compact PDF document.',
    engine: 'image-to-pdf',
    accept: 'image/png',
    defaultQuality: 0.75,
    steps: [
      'Select your PNG screenshot (payment receipt, admit card, or confirmation page).',
      'Click Run to convert and compress into a clean PDF.',
      'Download your ready-to-submit PDF file.'
    ],
    useCases: [
      { portal: 'Fee Receipt & Confirmation Screenshots', recommendedSize: '100KB – 300KB', format: 'PDF' }
    ],
    guide: 'When saving online fee receipts or application confirmations on mobile, screenshots save as PNG images while portals demand PDF uploads. SnapShrink converts PNG screenshots into crisp, lightweight PDFs locally.',
    faqs: [
      {
        q: 'Does it preserve full screenshot dimensions?',
        a: 'Yes, the PDF page matches your screenshot aspect ratio automatically without cropping.'
      }
    ]
  },
  {
    slug: 'bulk-image-compressor',
    category: 'Batch & Utilities',
    title: 'Fast Multi-Image Compressor',
    subtitle: 'Shrink product, blog, and assignment photos rapidly in seconds.',
    engine: 'image',
    accept: 'image/jpeg,image/jpg,image/png,image/webp',
    defaultKB: 120,
    guide: 'Optimizing images before uploading to Shopify, WordPress, or college project reports improves page load speed and prevents upload timeouts. Process photos one after another locally with zero daily caps.',
    steps: [
      'Drop your first photo and select your target KB size.',
      'Download the compressed file and click "Change file" for the next image.',
      'Repeat with zero daily limits.'
    ],
    useCases: [
      { portal: 'E-Commerce & Blog Assets', recommendedSize: '80KB – 150KB', format: 'JPG' }
    ],
    faqs: [
      {
        q: 'Is there a daily limit on how many files I can compress?',
        a: 'No. Because SnapShrink runs on your own device hardware, you can compress unlimited files free of charge.'
      }
    ]
  },
  {
    slug: 'pdf-to-jpg',
    category: 'Batch & Utilities',
    title: 'PDF Page to Compressed JPG',
    subtitle: 'Extract the first page of any PDF as a crisp, lightweight JPG image.',
    engine: 'pdf-to-jpg',
    accept: 'application/pdf',
    defaultQuality: 0.8,
    guide: 'Many application portals ask for an image (.jpg) of your admit card, fee receipt, or certificate when you only downloaded a PDF. SnapShrink renders your PDF page into a crisp, compressed JPEG image instantly.',
    steps: [
      'Upload your PDF document.',
      'Adjust output clarity if needed.',
      'Click Run and download your JPG image.'
    ],
    useCases: [
      { portal: 'PDF Receipt to JPG Image', recommendedSize: '80KB – 200KB', format: 'JPG' }
    ],
    faqs: [
      {
        q: 'Does PDF to JPG keep text sharp?',
        a: 'Yes, pages are rendered at high-DPI scale before JPEG compression.'
      }
    ]
  },
  {
    slug: 'merge-pdf',
    category: 'Batch & Utilities',
    title: 'Optimize & Re-Save PDF',
    subtitle: 'Strip bloat and re-compress heavy PDFs into a clean single document.',
    engine: 'pdf',
    accept: 'application/pdf',
    defaultQuality: 0.65,
    guide: 'Corrupted metadata, redundant font subsets, and oversized embedded scans make PDFs unnecessarily heavy. Re-saving through SnapShrink produces a clean, compact, portal-friendly PDF.',
    steps: [
      'Select your bloated PDF file.',
      'Click to optimize and rebuild the document.',
      'Download the clean PDF.'
    ],
    useCases: [
      { portal: 'Portal & Email Submission', recommendedSize: 'Under 500KB', format: 'PDF' }
    ],
    faqs: [
      {
        q: 'Does this remove sensitive metadata?',
        a: 'Yes, rebuilding the pages creates a fresh, clean PDF without legacy editing history.'
      }
    ]
  }
];