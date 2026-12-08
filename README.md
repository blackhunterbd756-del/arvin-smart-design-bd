# কমল কলি স্পোর্টিং ক্লাব

বাংলা ও ইংরেজিভিত্তিক ডিজিটাল সার্ভিস সেন্টার প্ল্যাটফর্ম। কম্পিউটার দোকান, ডকুমেন্ট প্রস্তুতি, প্রিন্ট এবং সংগঠনের কাগজপত্রের কাজকে মোবাইল-ফ্রেন্ডলি একটি জায়গায় আনার জন্য তৈরি।

## বর্তমান ব্রাউজার প্রোটোটাইপে যা কাজ করে

- মোবাইল ও কম্পিউটারে ব্যবহারযোগ্য সার্ভিস ড্যাশবোর্ড
- প্রিন্ট, ফটোকপি, স্ক্যান, টাইপিং, CV, ছবি/আইডি, অফিস, খেলাধুলা ও সংগঠনসহ সার্ভিস ক্যাটাগরি
- দোকানের কাজের অর্ডার, অফিস চালান, মানি রিসিট, চাকরির আবেদন, ভর্তি ফর্ম, CV, সদস্য ভর্তি, সদস্য কার্ড, কমিটি তালিকা, সভার কার্যবিবরণী, নোটিশ, অনুদান রসিদ, সার্টিফিকেট, মার্কশিট ও আইডি কার্ডের আলাদা ফর্ম
- নির্বাচিত ডকুমেন্ট অনুযায়ী প্রয়োজনীয় ইনপুট ফিল্ড
- ব্যক্তির ছবি, প্রতিষ্ঠানের লোগো এবং স্বাক্ষর/সিলের ছবি প্রিভিউতে যুক্ত করা
- সাদা প্রিন্ট-উপযোগী ডকুমেন্ট প্রিভিউ; ব্রাউজার থেকে প্রিন্ট বা PDF হিসেবে সংরক্ষণ
- কপি/পেজ ও একক মূল্য দিয়ে আনুমানিক মোট হিসাব
- কাজ Local Storage-এ সংরক্ষণ, তালিকা দেখা, আগের ফর্ম পুনরায় ব্যবহার, কাজের অবস্থা পরিবর্তন এবং মুছে ফেলা
- কাজের তালিকা CSV এবং JSON ব্যাকআপ হিসেবে ডাউনলোড; JSON ব্যাকআপ থেকে কাজ ফিরিয়ে আনা
- লোকাল ছবি এডিটর: ছবি রিসাইজ, ৯০°/১৮০°/২৭০° ঘোরানো, brightness পরিবর্তন, grayscale এবং JPG/PNG ডাউনলোড

## চালানো

GitHub Pages সক্রিয় থাকলে repository root-এর `index.html` হোমপেজ। লোকালি পরীক্ষা করতে ফাইলটি ব্রাউজারে খুলুন।

## গুরুত্বপূর্ণ সীমাবদ্ধতা

এটি এখনো browser-only prototype। সংরক্ষিত কাজ, ছবি ও ডেটা একই browser/device-এর মধ্যে সীমাবদ্ধ; স্বয়ংক্রিয় cloud sync নেই। JSON backup অন্য ডিভাইসে স্থানান্তরের একটি উপায়, কিন্তু এটি online database নয়। Login, নিরাপদ user roles, shared database, cloud storage, payment এবং multi-user dashboard এখনো তৈরি হয়নি। `pdf-tools.html`-এ ব্রাউজার-ভিত্তিক PDF merge/split আছে; PDF ইঞ্জিন CDN থেকে লোড করতে ইন্টারনেট লাগে, বড় বা password-protected PDF সীমাবদ্ধ হতে পারে। `management.html`-এ দোকানের আয়-ব্যয়, শিক্ষার্থী/ফি/উপস্থিতি এবং সংগঠনের সদস্য তালিকার প্রাথমিক local record, CSV ও JSON backup আছে; এটি পূর্ণ inventory, marksheet automation বা multi-user software নয়। ছবি এডিটরে resize/rotate/brightness/grayscale আছে; background removal ও advanced layer editor নেই। সরকারি পোর্টালে OTP/password ব্যবহারকারী নিজে নিয়ন্ত্রণ করবেন; এই সাইট সেগুলো সংগ্রহ বা স্বয়ংক্রিয়ভাবে জমা দেয় না।

## পরবর্তী ধাপ

1. দোকানের কাজের বিস্তারিত line-item, মূল্য তালিকা, customer ledger, আয়-ব্যয় ও রিপোর্ট
2. ছবি crop/resize, background tools এবং উন্নত PDF utilities
3. সংগঠন/স্কুল/অফিসের পৃথক dashboard, marksheet ও permission workflow
4. নিরাপদ authentication, shared database এবং প্রয়োজন অনুযায়ী cloud file storage
5. বাস্তব deployment, mobile testing এবং প্রতিটি ফর্মের print quality যাচাই

কোনো ফিচার সম্পূর্ণ না হলে সেটিকে সম্পূর্ণ বলে দাবি করা হবে না। বাহ্যিক backend বা billing লাগলে আগে তা পরিষ্কারভাবে জানানো হবে।
## Design Studio
- `studio.html` opens a dedicated design workspace for promotional posters/banners, cricket and football registration forms, fixtures, results/points tables, business cards, invitations, organization letters/notices, certificates, member forms, donation receipts and shop invoices.
- Add an organization logo, person/team photo, and signature/seal image; edit text, theme color, page size (A4/A5/card/poster), alignment and heading size.
- Download the complete editable project as JSON and reopen it later; download the current print design as HTML or export its text as TXT.
- Print layouts are available for A4, A5, cards and poster format. The studio works locally in the browser and does not upload images or sync work between devices.

## Form usability update
- Clear Bengali instructions and simpler labels across the dashboard and design studio.
- Mobile screens use a single-column form and larger, easier-to-read inputs.
- Dynamic document fields include plain-language placeholders and optional-field guidance.

## Visual theme
- Main dashboard and design studio use a clean premium white interface with blue-teal accents, readable dark text, soft borders and mobile-friendly layouts.

## সংগঠন ম্যানেজার
- `organization.html`: সদস্য (সার্চ, ফিল্টার, এডিট), চাঁদা ও রসিদ প্রিন্ট, সভা ও নোটিশ, কমিটি তালিকা, বার্ষিক রিপোর্ট, JSON ব্যাকআপ ও CSV ইমপোর্ট/এক্সপোর্ট।
- তথ্য এই ব্রাউজারের Local Storage-এ থাকে; শেয়ার্ড ডেটাবেস বা লগইন এখনো নেই।

## সাইটের কাঠামো (সংগঠনের ওয়েবসাইট)
- `index.html`: সংগঠনের পাবলিক হোমপেজ। সব লেখা ফাইলের ওপরের `SITE` অংশ থেকে বদলানো যায়।
- `organization.html`: সদস্য, চাঁদা, সভা, কমিটি ও রিপোর্টের প্যানেল।
- `tools.html`: আগের সার্ভিস ড্যাশবোর্ড (প্রিন্ট, কাজের ফর্ম, ছবি এডিটর)।
- `studio.html`, `pdf-tools.html`, `management.html`: আগের মতোই।

## সম্পাদনা প্যানেল
- `admin.html` থেকে কমিটি (ছবিসহ), নোটিশ, যোগাযোগ ও ক্লাবের পরিচিতি বদলানো যায়। সংরক্ষণ করলে `site-data.json` আপডেট হয় এবং সাইট নিজে থেকে বদলে যায়।
- প্রবেশের জন্য GitHub Fine-grained টোকেন লাগে (শুধু এই রিপো, Contents: Read and write)। টোকেন কারও সঙ্গে শেয়ার করবেন না।
- `index.html` হলো ডিফল্ট লেখা; `site-data.json` থাকলে তার তথ্য ডিফল্টের ওপর বসে।

## অতিরিক্ত সুবিধা
- হোমপেজে মেনু হাইলাইট, ওপরে যাওয়ার বোতাম, ফেসবুক/WhatsApp শেয়ার, ট্যাব আইকন ও `404.html`।
- সম্পাদনা প্যানেলে গ্যালারির ছবি আপলোড ও পরিসংখ্যান বার (`stats`, `gallery` কী) সম্পাদনা।
