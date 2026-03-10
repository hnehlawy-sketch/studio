
export default function TermsAndConditionsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-24 sm:py-32">
      <div className="mx-auto">
        <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
          شروط وأحكام الاستخدام
        </h1>
        <p className="mt-6 text-lg text-foreground/80">
          آخر تحديث: {new Date().toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>

        <div className="prose prose-lg mt-12 max-w-none text-foreground/90">
          <p>
            يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام موقعنا{" "}
            <a href="https://ai-aman.online" className="text-primary">
              ai-aman.online
            </a>{" "}
            (المشار إليه بـ "الخدمة").
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            1. قبول الشروط
          </h2>
          <p>
            من خلال الوصول إلى الخدمة أو استخدامها، فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق على أي جزء من الشروط، فلا يجوز لك الوصول إلى الخدمة.
          </p>
          
          <h2 className="font-headline text-2xl font-bold mt-8">
            2. وصف الخدمة
          </h2>
          <p>
            نحن شركة سورية نقدم حلولاً تقنية متقدمة. خدمتنا الأساسية الحالية هي "Chat Aman AI"، وهو جزء من مجموعة تطبيقات مستقبلية سيتم إطلاقها تحت العلامة التجارية "أمان"، وتشمل:
          </p>
          <ul>
            <li>Aman Wallet Pay</li>
            <li>Aman Wallet Crypto</li>
            <li>Dr. Aman (طبيبك أمان)</li>
            <li>Aman Lawyer (المستشار المحامي أمان)</li>
            <li>Aman Store (متجر أمان الإلكتروني)</li>
          </ul>
          <p>
            نحن نسعى لنكون سبّاقين في عالم التكنولوجيا من خلال دمج أحدث الابتكارات لخدمة سوريا والعالم.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            3. استخدام الخدمة
          </h2>
          <p>
            أنت توافق على عدم استخدام الخدمة لأي غرض غير قانوني أو محظور بموجب هذه الشروط. أنت مسؤول عن جميع أنشطتك المتعلقة بالخدمة.
          </p>
          
          <h2 className="font-headline text-2xl font-bold mt-8">
            4. سياسة الخصوصية
          </h2>
          <p>
            يخضع استخدامك للخدمة أيضًا لسياسة الخصوصية الخاصة بنا. من خلال استخدام الخدمة، فإنك تقر بأنك قد قرأت وفهمت{" "}
            <a href="/privacy" className="text-primary">
              سياسة الخصوصية
            </a>
            .
          </p>
          <p>
            أنت تقر وتوافق على أننا نجمع ونحتفظ ببيانات استخدامك، بما في ذلك المحادثات والصور وسجلات الدخول، لغرضين رئيسيين: (1) ضمان أمن الخدمة، (2) تدريب وتطوير نظام ذكاء اصطناعي مستقل وجديد خاص بنا. نحن نؤكد أننا لا نبيع أو نشارك هذه البيانات مع أي أطراف ثالثة.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            5. إنهاء الخدمة
          </h2>
          <p>
            يجوز لنا إنهاء أو تعليق وصولك إلى خدمتنا على الفور، دون إشعار مسبق أو مسؤولية، لأي سبب من الأسباب، بما في ذلك على سبيل المثال لا الحصر إذا انتهكت الشروط.
          </p>

          <h2 className="font-headline text-2xl font-bold mt-8">
            6. القانون الحاكم
          </h2>
          <p>
            تخضع هذه الشروط وتُفسر وفقًا لقوانين الجمهورية العربية السورية، بغض النظر عن تعارضها مع أحكام القوانين.
          </p>
          
          <h2 className="font-headline text-2xl font-bold mt-8">
            7. تواصل معنا
          </h2>
          <p>
            إذا كانت لديك أي أسئلة حول هذه الشروط، يمكنك التواصل معنا عبر:
          </p>
          <ul>
            <li>
              البريد الإلكتروني:{" "}
              <a href="mailto:info@ai-aman.online" className="text-primary">
                info@ai-aman.online
              </a>
            </li>
            <li>العنوان: دمشق، سوريا</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

