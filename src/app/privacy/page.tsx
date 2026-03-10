
export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-24 sm:py-32">
      <div className="mx-auto">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
          سياسة الخصوصية
        </h1>
        <p className="mt-6 text-lg text-foreground/80">
          آخر تحديث: {new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        <div className="prose prose-lg mt-12 max-w-none text-foreground/90">
          <p>
            مرحباً بك في موقع{" "}
            <a href="https://ai-aman.online" className="text-primary">
              ai-aman.online
            </a>
            . نحن شركة سورية متخصصة في تطوير الحلول التقنية المبتكرة. خصوصيتك تهمنا، وتوضح هذه السياسة كيفية جمعنا واستخدامنا وحمايتنا لمعلوماتك الشخصية.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            1. المعلومات التي نجمعها
          </h2>
          <p>
            عند استخدامك لخدماتنا، قد نجمع الأنواع التالية من المعلومات:
          </p>
          <ul>
            <li>
              <strong>معلومات الحساب:</strong> البيانات التي تقدمها عند إنشاء حساب، مثل معلومات تسجيل الدخول.
            </li>
            <li>
              <strong>محتوى المستخدم:</strong> المحادثات، الصور، الأوامر النصية، والمحتوى الذي يتم توليده عبر خدماتنا.
            </li>
            <li>
              <strong>بيانات الاستخدام والأمان:</strong> نحتفظ بسجلات تفصيلية حول كيفية استخدامك للخدمة، بما في ذلك سجلات الدخول وتفاصيل الجلسات، وذلك لأغراض أمنية ولتحسين جودة الخدمة.
            </li>
          </ul>

          <h2 className="font-headline text-2xl font-bold mt-8">
            2. كيف نستخدم معلوماتك
          </h2>
          <p>
            نستخدم المعلومات التي نجمعها للأغراض التالية:
          </p>
          <ul>
            <li>
              <strong>تقديم وتحسين خدماتنا:</strong> لتشغيل وصيانة وتحسين ميزات ووظائف خدماتنا.
            </li>
            <li>
              <strong>الأمان:</strong> لحماية خدماتنا ومستخدمينا من الاحتيال والوصول غير المصرح به والأنشطة غير القانونية الأخرى.
            </li>
            <li>
              <strong>التدريب والتطوير:</strong> نستخدم البيانات التي نجمعها، بما في ذلك المحادثات والصور والمحتوى الذي يتم توليده، لتدريب وتطوير نظام ذكاء اصطناعي جديد ومستقل خاص بنا، والذي سيكون منفصلاً تماماً عن أي نماذج لغوية أخرى مثل Gemini.
            </li>
          </ul>

          <h2 className="font-headline text-2xl font-bold mt-8">
            3. مشاركة البيانات
          </h2>
          <p>
            نحن نأخذ خصوصيتك على محمل الجد. نؤكد بشكل قاطع أننا **لا نبيع أو نؤجر أو نشارك بياناتك الشخصية مع أي جهات خارجية** لأغراض تجارية أو تسويقية. تظل بياناتك سرية وتُستخدم فقط للأغراض الموضحة في هذه السياسة.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            4. أمن البيانات
          </h2>
          <p>
            نحن نتخذ تدابير أمنية معقولة لحماية معلوماتك من الفقدان أو السرقة أو سوء الاستخدام أو الوصول غير المصرح به. ومع ذلك، لا توجد طريقة نقل عبر الإنترنت أو تخزين إلكتروني آمنة بنسبة 100%.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            5. تطبيقات "أمان" المستقبلية
          </h2>
          <p>
            خدمة الدردشة الحالية هي جزء من مجموعة تطبيقات متكاملة سيتم إطلاقها في السوق تحت اسم "أمان"، والتي ستشمل:
          </p>
          <ul>
            <li>Aman Wallet Pay</li>
            <li>Aman Wallet Crypto</li>
            <li>Dr. Aman</li>
            <li>Aman Lawyer</li>
            <li>Aman Store</li>
          </ul>
          <p>
            قد تنطبق سياسات خصوصية إضافية على هذه الخدمات عند إطلاقها.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            6. التغييرات على هذه السياسة
          </h2>
          <p>
            قد نقوم بتحديث سياسة الخصوصية هذه من وقت لآخر. سنقوم بإعلامك بأي تغييرات عن طريق نشر السياسة الجديدة على هذه الصفحة.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            7. تواصل معنا
          </h2>
          <p>
            إذا كانت لديك أي أسئلة حول سياسة الخصوصية هذه، يمكنك التواصل معنا عبر:
          </p>
          <ul>
            <li>
              البريد الإلكتروني:{" "}
              <a href="mailto:info@ai-aman.online" className="text-primary">
                info@ai-aman.online
              </a>
            </li>
            <li>العنوان: دمشق، سوريا</li>
            <li>
              الموقع الإلكتروني:{" "}
              <a href="https://ai-aman.online" className="text-primary">
                ai-aman.online
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

