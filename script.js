/* ==========================================================================
   Portfolio configuration
   ========================================================================== */
const PROFILE_CONFIG = {
  email: 'Mohamed.elarief28@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/mshaabanelarief/',
  githubUrl: 'https://github.com/elarief92',
  photoUrl: 'Photo.jpg'
};

/* ==========================================================================
   Optional custom photo / social links wiring
   ========================================================================== */
(function applyConfig() {
  if (PROFILE_CONFIG.photoUrl) {
    const slot = document.getElementById('avatarSlot');
    if (slot) {
      slot.innerHTML = `<img fetchpriority="high" src="${PROFILE_CONFIG.photoUrl}" alt="Mohamed Shaaban Elarief" />`;
    }
  }
  const li = document.getElementById('linkedinLink');
  if (li) {
    if (PROFILE_CONFIG.linkedinUrl) {
      li.href = PROFILE_CONFIG.linkedinUrl;
      li.target = '_blank';
    } else {
      li.style.display = 'none';
      if (li.nextElementSibling && li.nextElementSibling.tagName === 'SPAN') {
        li.nextElementSibling.style.display = 'none';
      }
    }
  }
  const gh = document.getElementById('githubLink');
  if (gh) {
    if (PROFILE_CONFIG.githubUrl) {
      gh.href = PROFILE_CONFIG.githubUrl;
      gh.target = '_blank';
    } else {
      gh.style.display = 'none';
      if (gh.nextElementSibling && gh.nextElementSibling.tagName === 'SPAN') {
        gh.nextElementSibling.style.display = 'none';
      }
    }
  }
})();

/* ==========================================================================
   5x5 Pixel Glyph Renderer for Hero Name
   ========================================================================== */
const GLYPHS = {
  E: ['11111', '10000', '11110', '10000', '11111'],
  L: ['10000', '10000', '10000', '10000', '11111'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  R: ['11110', '10001', '11110', '10100', '10011'],
  I: ['11111', '00100', '00100', '00100', '11111'],
  F: ['11111', '10000', '11110', '10000', '10000']
};

function renderHeroName(lang) {
  const el = document.getElementById('pname');
  if (!el) return;
  if (lang === 'ar') {
    el.className = 'pname ar-word';
    el.textContent = 'العريف';
    return;
  }
  el.className = 'pname';
  el.innerHTML = '';
  const word = 'ELARIEF';
  for (const ch of word) {
    const grid = document.createElement('span');
    grid.className = 'glyph';
    const rows = GLYPHS[ch];
    rows.forEach((row) => {
      for (const bit of row) {
        const b = document.createElement('b');
        if (bit === '1') {
          b.className = 'on';
        }
        grid.appendChild(b);
      }
    });
    el.appendChild(grid);
  }
}

/* ==========================================================================
   Translations (EN + Arabic RTL)
   ========================================================================== */
const I18N = {
  en: {
    download_cv: 'Download CV',
    cloud_study: 'GCP & OCI — knowledge / currently studying',
    gitops_study: 'Currently learning Argo CD & GitOps',
    brand: 'ELARIEF',
    nav_contact: 'contact',
    nav_pipeline: 'how I ship',
    nav_about: 'impact & about',
    nav_skills: 'skills',
    nav_exp: 'experience',
    nav_proj: 'projects',
    nav_certs: 'certs',
    nav_cv: 'View CV',
    quick_whatsapp: 'WhatsApp ↗',
    hero_status: 'open to opportunities',
    hero_prompt: "> hello, world. I'm",
    headline: 'SENIOR DEVOPS ENGINEER | CLOUD & DEVSECOPS',
    hero_fullname: 'Mohamed Shaaban Elarief',
    hero_tag: 'I build <strong>reusable Jenkins pipelines</strong>, automate cloud infrastructure with Terraform and Ansible, and run production Kubernetes clusters on Azure.',
    hero_cta_work: 'view projects ↓',
    chip_k8s: 'kubernetes · aks',
    chip_sec: 'devsecops · sbom',
    chip_cicd: 'ci/cd · shared libs',
    chip_cloud: 'azure · aws',
    chip_loc: 'riyadh, ksa',
    sec_about: 'impact & about',
    about_p1: 'I’m a <strong>Senior DevOps and Cloud Engineer</strong> based in Riyadh with <strong>9+ years in IT</strong>. I help development teams release software safely by giving them a consistent way to build, test, deploy and roll back changes.',
    about_p2: 'At Tawuniya, I build <strong>Jenkins Shared Libraries</strong> for Java, .NET and Node.js applications. I integrate SonarQube into CI/CD pipelines so teams can catch exposed secrets and vulnerable dependencies before release and generate a software bill of materials (SBOM).',
    about_p3: 'I use <strong>Terraform</strong> to provision Kubernetes clusters on Azure (AKS), and <strong>Ansible</strong> to configure environments. My work also spans Red Hat OpenShift and hybrid environments, drawing on my background in Linux, Windows and virtualization.',
    fact_role_k: 'ROLE',
    fact_role_v: 'Senior DevOps · DevSecOps',
    fact_focus_k: 'FOCUS',
    fact_focus_v: 'CI/CD · IaC · Kubernetes',
    fact_loc_k: 'BASED IN',
    fact_loc_v: 'Riyadh, KSA (Transferable Iqama)',
    fact_lang_k: 'LANGUAGES',
    fact_lang_v: 'Arabic (Native) · English',
    stat_1: 'years in IT, cloud & DevOps',
    stat_2: 'industry certifications earned',
    stat_3: 'cloud platforms (Azure · AWS)',
    stat_4: 'K8s platforms (AKS · OpenShift)',
    cap1_t: 'CI/CD & Shared Libraries',
    cap1_d: 'Build reusable Jenkins pipelines and Azure DevOps workflows for web applications, APIs, Flutter apps, and VM workloads. Integrate Git, Bitbucket, Jira, and Nexus for release traceability.',
    cap1_o: '→ standardized build, deploy & rollback workflows',
    cap2_t: 'DevSecOps & Quality Gates',
    cap2_d: 'SonarQube Enterprise & Advanced Security administration: SAST, SCA, secrets detection, taint analysis, PR validation, license compliance, and SBOMs.',
    cap2_o: '→ security embedded before production release',
    cap3_t: 'Kubernetes & Containers',
    cap3_d: 'Provision AKS, deploy with Docker and Helm, and support workloads on Kubernetes and OpenShift. Use NGINX Ingress, rolling updates, and health probes to operate applications.',
    cap3_o: '→ reliable, portable container orchestration',
    cap4_t: 'Infrastructure as Code',
    cap4_d: 'Provision Azure and AWS infrastructure with Terraform, manage configuration with Ansible, and integrate Azure Key Vault with AKS using managed identities and the Secrets Store CSI Driver.',
    cap4_o: '→ consistent, version-controlled environments',
    cap5_t: 'Observability & Operations',
    cap5_d: 'Monitor application performance and infrastructure health with Datadog and Dynatrace. Troubleshoot production deployments and automate Jenkins configuration backup and disaster recovery synchronization.',
    cap5_o: '→ proactive visibility across app & infra layers',
    cap6_t: 'Enterprise & Hybrid Systems',
    cap6_d: 'Deep foundation across webMethods, Tomcat, IIS, Nutanix HCI, VMware vSphere, Veeam DR, FortiGate, Active Directory, and M365.',
    cap6_o: '→ bridge between legacy enterprise & cloud-native',
    pipe_hdr: 'HOW I SHIP · SECURE & AUTOMATED END-TO-END',
    pipe_ftr: 'code → nexus → sbom → dev → staging → prod',
    sec_skills: 'technical skills',
    sk1_t: 'CLOUD & ORCHESTRATION',
    sk2_t: 'CI/CD, IAC & AUTOMATION',
    sk3_t: 'DEVSECOPS & OBSERVABILITY',
    sk4_t: 'PLATFORMS, VIRTUALIZATION & ENTERPRISE',
    sec_exp: 'professional experience',
    exp1_date: 'JAN 2026 — PRESENT',
    exp1_role: 'Resident Consultant – DevOps Engineer',
    exp1_org: 'Tawuniya · Riyadh, Saudi Arabia',
    exp1_b1: "Design and maintain Jenkins CI/CD pipelines for Java, .NET, React, Next.js, Node.js, and Spring Boot applications.",
    exp1_b2: "Develop reusable Jenkins Shared Libraries to standardize build, test, security scanning, deployment, and rollback workflows.",
    exp1_b3: "Integrate Jenkins with Bitbucket, Jira, SonarQube, and Sonatype Nexus Repository.",
    exp1_b4: "Administer SonarQube Enterprise, including Quality Gates, branch analysis, pull request validation, and code coverage.",
    exp1_b5: "Implement SAST capabilities including vulnerability detection, security hotspots, secrets detection, and taint analysis.",
    exp1_b6: "Implement SCA using SonarQube Advanced Security to identify dependency vulnerabilities, support open-source license compliance, and generate Software Bills of Materials (SBOM).",
    exp1_b7: "Automate Software AG webMethods Integration Server package builds and deployments across multiple environments.",
    exp1_b8: "Automate application deployments to JBoss EAP and Apache Tomcat on Linux and Windows servers; administer Jenkins controllers and build agents.",
    exp1_b9: "Troubleshoot CI/CD, build, dependency, security scanning, and deployment issues.",
    exp2_date: 'MAY 2024 — DEC 2025',
    exp2_role: 'DevOps Engineer',
    exp2_org: 'Saudi Electronic University (SEU) · Saudi Arabia',
    exp2_b1: "Designed and implemented Azure DevOps CI/CD pipelines for containerized applications, iOS and Android mobile apps, and VM-based applications across environments.",
    exp2_b2: "Configured XML and inherited processes in Azure DevOps Server to tailor project collections to business requirements.",
    exp2_b3: "Provisioned and managed Azure infrastructure and AKS clusters using Terraform; automated environment configuration with Ansible.",
    exp2_b4: "Monitored application performance and infrastructure health using Dynatrace and prepared operational reports.",
    exp2_b5: "Managed work items in Azure Boards, coordinated requirements and changes with teams, and administered Apache Tomcat, IIS, and Linux environments.",
    exp3_date: 'AUG 2023 — MAY 2024',
    exp3_role: 'Senior Platform Engineer – Senior Cloud Engineer',
    exp3_org: 'B.Tech / blabs',
    exp3_b1: 'Automated Azure and AWS infrastructure provisioning and management with Terraform, including AKS clusters on Azure.',
    exp3_b2: "Managed application deployments on AKS and Red Hat OpenShift and developed Jenkins CI/CD pipelines across environments.",
    exp3_b3: "Administered Nutanix HCI clusters through Prism, covering compute, storage, networking, cluster health, data protection, and disaster recovery across sites.",
    exp3_b4: "Administered Microsoft 365, Exchange Online, SharePoint, Teams, and Intune with hybrid SCCM integration.",
    exp3_b5: "Monitored applications, infrastructure, and site availability using Datadog and prepared operational reports.",
    exp4_date: 'MAR 2022 — JUL 2023',
    exp4_role: 'Senior System Administrator',
    exp4_org: 'B.Tech / blabs',
    exp4_b1: "Administered Nutanix HCI clusters and Microsoft Azure resources.",
    exp4_b2: "Configured and managed Microsoft Hyper-V and VMware vSphere virtualization environments.",
    exp4_b3: "Configured Dell EMC Data Domain and QNAP storage for backup repositories and file sharing; managed Veeam Backup & Replication for critical systems.",
    exp4_b4: "Administered Microsoft 365, Exchange Online, SharePoint, and Teams; managed Active Directory, DNS, DHCP, SCCM, and RADIUS.",
    exp5_date: 'DEC 2020 — FEB 2022',
    exp5_role: 'IT System Administrator',
    exp5_org: 'AlRabat Business Group',
    exp5_b1: "Administered VMware vSphere and vCenter, including Distributed Resource Scheduler (DRS), High Availability (HA), and Fault Tolerance.",
    exp5_b2: "Managed Active Directory, DNS, DHCP, Windows Server Update Services (WSUS), and Windows Deployment Services (WDS).",
    exp5_b3: "Managed Veeam Backup & Replication and QNAP NAS storage for backup repositories and file sharing.",
    exp5_b4: "Managed FortiGate firewalls at headquarters and the call center; implemented passive network infrastructure at The Yard Mall and connectivity with headquarters.",
    exp5_b5: "Administered CCTV systems across Sehha pharmacy branches.",
    exp6_date: 'MAY 2017 — NOV 2020',
    exp6_role: 'IT Specialist',
    exp6_org: 'AIC Steel',
    exp6_b1: "Administered Active Directory, DNS, DHCP, SCCM, and Windows file and print services.",
    exp6_b2: "Administered Microsoft Exchange Server and configured Microsoft Hyper-V virtualization environments.",
    exp6_b3: "Managed FortiGate firewalls, Cisco wireless access points, Acronis backup, and QNAP storage solutions.",
    edu_date: '2009 — 2013 · EDUCATION',
    edu_role: 'B.Sc. Computers and Information — Information Technology',
    edu_org: 'Menoufia University · Egypt',
    sec_proj: 'selected projects',
    p1_t: 'Reusable Jenkins DevSecOps Platform',
    badge_prod: 'Tawuniya',
    p1_d: 'I built a shared Jenkins library so Java, .NET, and JavaScript teams could use the same build, test, and deployment steps. I integrated SonarQube Enterprise security checks and automated rollbacks for Apache Tomcat on Linux and Windows.',
    p2_t: 'Mobile CI/CD for Three App Stores & AKS Automation',
    badge_seu: 'SEU',
    p2_d: 'I automated Flutter builds, signing, and publishing to the Apple App Store, Google Play, and Huawei AppGallery. I also provisioned AKS with Terraform and configured environments with Ansible.',
    p3_t: 'Cloud Infrastructure, Kubernetes & Hybrid HCI',
    badge_btech: 'B.Tech / blabs',
    p3_d: 'I used Terraform to provision Azure and AWS infrastructure, including AKS clusters on Azure. I deployed applications on Red Hat OpenShift, managed Nutanix Prism HCI clusters with cross-site disaster recovery, and monitored availability with Datadog.',
    p4_t: 'Enterprise Virtualization, Backup & Network Core',
    badge_ent: 'Multi-Site',
    p4_d: 'Engineered resilient VMware vSphere/vCenter clusters (HA, DRS, Fault Tolerance), Dell EMC Data Domain & QNAP storage backed by Veeam, FortiGate firewalls across HQ/call centers, and passive network connectivity.',
    proj_meta_req: 'production initiative · architecture walkthrough on request',
    sec_certs: 'certifications',
    st1_t: 'Foundations',
    st1_s: 'CCNA · MCSA · VCP',
    st2_t: 'Hybrid & HCI',
    st2_s: 'NCA · NCP-MCI',
    st3_t: 'Cloud certifications',
    st3_s: 'AZ-104 · AWS',
    st4_t: 'Architecture & K8s',
    st4_s: 'AZ-305 · CKA',
    st5_t: 'DevSecOps',
    st5_s: 'SAST · SCA · SBOM',
    road_cap: 'systems admin → cloud & platform engineer → senior devops & devsecops',
    ct_p: 'Open to Senior DevOps, Cloud, Platform & DevSecOps roles in Riyadh or remote — and always happy to talk CI/CD, Kubernetes, and security automation.',
    ct_copy: 'copy email',
    ft_built: 'built with pixels & yaml',
    ft_motto: 'automate cleanly, secure early',
    copied_msg: 'Email copied to clipboard!'
  },
  ar: {
    download_cv: 'تحميل السيرة الذاتية',
    cloud_study: 'GCP وOCI — معرفة نظرية / قيد الدراسة حالياً',
    gitops_study: 'أتعلّم حالياً Argo CD وGitOps',
    brand: 'العريف',
    nav_contact: 'تواصل',
    nav_pipeline: 'آلية التسليم',
    nav_about: 'الأثر ونبذة عني',
    nav_skills: 'المهارات',
    nav_exp: 'الخبرات',
    nav_proj: 'أبرز الأعمال',
    nav_certs: 'الشهادات',
    nav_cv: 'السيرة الذاتية',
    quick_whatsapp: 'واتساب ↗',
    hero_status: 'متاح للفرص المناسبة',
    hero_prompt: '> أهلاً بك، أنا',
    headline: 'مهندس DevOps أول | الحوسبة السحابية وDevSecOps',
    hero_fullname: 'محمد شعبان العريف',
    hero_tag: 'مهندس أول متخصّص في بناء <strong>منصات CI/CD والسحابة الآمنة</strong> — مكتبات Jenkins المشتركة، وأتمتة DevSecOps (SAST · SCA · SBOM)، وTerraform وAnsible، وإدارة Kubernetes على Azure وOpenShift.',
    hero_cta_work: 'استعرض أعمالي ↓',
    chip_k8s: 'kubernetes · aks',
    chip_sec: 'devsecops · sbom',
    chip_cicd: 'ci/cd · shared libs',
    chip_cloud: 'azure · aws',
    chip_loc: 'الرياض، السعودية',
    sec_about: 'الأثر ونبذة عني',
    about_p1: 'أنا <strong>مهندس أول في DevOps والحوسبة السحابية</strong> مقيم في الرياض، ولديّ <strong>أكثر من 9 سنوات من الخبرة في تقنية المعلومات</strong>. أساعد فرق التطوير على إصدار البرمجيات بأمان من خلال توحيد خطوات البناء والاختبار والنشر والعودة إلى الإصدار السابق.',
    about_p2: 'في التعاونية، أطوّر <strong>مكتبات Jenkins مشتركة</strong> لتطبيقات Java و.NET وNode.js. أدمج SonarQube في خطوط CI/CD لاكتشاف الأسرار المكشوفة والثغرات في المكتبات البرمجية قبل الإصدار، وإنشاء قائمة مكوّنات البرمجيات (SBOM).',
    about_p3: 'استخدمت <strong>Terraform وAnsible</strong> لأتمتة إنشاء البنية التحتية السحابية وتهيئتها، بما فيها عناقيد Kubernetes على Azure (AKS). وتشمل خبرتي أيضاً Red Hat OpenShift والبيئات الهجينة، مستفيداً من خبرتي في إدارة Linux وWindows والمحاكاة الافتراضية.',
    fact_role_k: 'المسمّى',
    fact_role_v: 'مهندس DevOps وDevSecOps أول',
    fact_focus_k: 'التركيز',
    fact_focus_v: 'CI/CD · IaC · Kubernetes',
    fact_loc_k: 'الموقع',
    fact_loc_v: 'الرياض، السعودية (إقامة قابلة للنقل)',
    fact_lang_k: 'اللغات',
    fact_lang_v: 'العربية (لغة أم) · الإنجليزية',
    stat_1: 'سنوات خبرة في IT والسحابة وDevOps',
    stat_2: 'شهادة مهنية معتمدة',
    stat_3: 'منصات سحابية (Azure · AWS)',
    stat_4: 'منصات Kubernetes (AKS · OpenShift)',
    cap1_t: 'CI/CD والمكتبات المشتركة',
    cap1_d: 'أبني خطوط Jenkins قابلة لإعادة الاستخدام ومسارات Azure DevOps لتطبيقات الويب وواجهات API وتطبيقات Flutter والأجهزة الافتراضية، وأربط Git وBitbucket وJira وNexus لتتبّع الإصدارات.',
    cap1_o: '← توحيد عمليات البناء والنشر والتراجع',
    cap2_t: 'DevSecOps وبوابات الجودة',
    cap2_d: 'إدارة SonarQube Enterprise والأمان المتقدم: SAST وSCA وكشف الأسرار وتحليل Taint وفحص PR وتراخيص المصدر المفتوح وSBOM.',
    cap2_o: '← دمج الأمان قبل الإطلاق للإنتاج',
    cap3_t: 'Kubernetes والحاويات',
    cap3_d: 'أجهّز مجموعات AKS، وأنشر التطبيقات باستخدام Docker وHelm، وأدعم أحمال العمل على Kubernetes وOpenShift باستخدام NGINX Ingress والتحديثات التدريجية وفحوصات الصحة.',
    cap3_o: '← تشغيل حاويات موثوق وقابل للتوسّع',
    cap4_t: 'البنية التحتية ككود (IaC)',
    cap4_d: 'أجهّز بنية Azure وAWS باستخدام Terraform، وأدير التهيئة باستخدام Ansible، وأربط Azure Key Vault مع AKS باستخدام الهويات المُدارة وبرنامج Secrets Store CSI Driver.',
    cap4_o: '← بيئات متسقة وخاضعة للتحكم بالإصدارات',
    cap5_t: 'المراقبة والعمليات',
    cap5_d: 'أراقب أداء التطبيقات وصحة البنية التحتية باستخدام Datadog وDynatrace، وأعالج مشكلات النشر في الإنتاج، وأؤتمت النسخ الاحتياطي لإعدادات Jenkins ومزامنتها للتعافي من الكوارث.',
    cap5_o: '← رؤية استباقية للتطبيقات والبنية التحتية',
    cap6_t: 'الأنظمة المؤسسية والهجينة',
    cap6_d: 'خبرة واسعة في webMethods وTomcat وIIS وNutanix HCI وVMware vSphere وVeeam وFortiGate وActive Directory وM365.',
    cap6_o: '← ربط سلس بين الأنظمة المؤسسية والسحابة',
    pipe_hdr: 'منهجية التسليم · أتمتة وأمان من البداية للنهاية',
    pipe_ftr: 'code → nexus → sbom → dev → staging → prod',
    sec_skills: 'المهارات التقنية',
    sk1_t: 'السحابة وإدارة الحاويات',
    sk2_t: 'CI/CD وIaC والأتمتة',
    sk3_t: 'DEVSECOPS والمراقبة',
    sk4_t: 'المنصات والمحاكاة الافتراضية والأنظمة',
    sec_exp: 'الخبرات المهنية',
    exp1_date: 'يناير 2026 — الحالي',
    exp1_role: 'استشاري مقيم – مهندس DevOps',
    exp1_org: 'التعاونية للتأمين · الرياض، السعودية',
    exp1_b1: "أصمّم وأصون خطوط CI/CD باستخدام Jenkins لتطبيقات Java و.NET وReact وNext.js وNode.js وSpring Boot.",
    exp1_b2: "أطوّر مكتبات Jenkins مشتركة قابلة لإعادة الاستخدام لتوحيد عمليات البناء والاختبار والفحص الأمني والنشر والعودة إلى الإصدار السابق.",
    exp1_b3: "أربط Jenkins مع Bitbucket وJira وSonarQube وSonatype Nexus Repository.",
    exp1_b4: "أدير SonarQube Enterprise، بما يشمل بوابات الجودة وتحليل الفروع والتحقق من طلبات الدمج وقياس تغطية الاختبارات.",
    exp1_b5: "أطبّق التحليل الأمني الساكن (SAST) لاكتشاف الثغرات والمواضع الحساسة أمنياً والأسرار المكشوفة وتحليل تدفق البيانات غير الموثوقة.",
    exp1_b6: "أستخدم SonarQube Advanced Security لتحليل مكوّنات البرمجيات (SCA) وتحديد ثغرات التبعيات ودعم الامتثال لتراخيص المصادر المفتوحة وإنشاء قوائم مكوّنات البرمجيات (SBOM).",
    exp1_b7: "أؤتمت بناء حزم Software AG webMethods Integration Server ونشرها في بيئات متعددة.",
    exp1_b8: "أؤتمت نشر التطبيقات على JBoss EAP وApache Tomcat على خوادم Linux وWindows، وأدير وحدات التحكم ووكلاء البناء في Jenkins.",
    exp1_b9: "أشخّص وأحلّ مشكلات خطوط CI/CD والبناء والتبعيات والفحص الأمني والنشر.",
    exp2_date: 'مايو 2024 — ديسمبر 2025',
    exp2_role: 'مهندس DevOps',
    exp2_org: 'الجامعة السعودية الإلكترونية (SEU) · السعودية',
    exp2_b1: "صمّمت ونفّذت خطوط CI/CD باستخدام Azure DevOps لتطبيقات الحاويات وتطبيقات iOS وAndroid والتطبيقات المستضافة على أجهزة افتراضية في بيئات متعددة.",
    exp2_b2: "هيّأت عمليات XML والعمليات الموروثة في Azure DevOps Server لتخصيص مجموعات المشاريع وفق متطلبات العمل.",
    exp2_b3: "أنشأت وأدرت بنية Azure وعناقيد AKS باستخدام Terraform، وأتمتّ تهيئة البيئات باستخدام Ansible.",
    exp2_b4: "راقبت أداء التطبيقات وحالة البنية التحتية باستخدام Dynatrace وأعددت تقارير التشغيل.",
    exp2_b5: "أدرت عناصر العمل في Azure Boards ونسّقت المتطلبات والتغييرات مع الفرق وأدرت بيئات Apache Tomcat وIIS وLinux.",
    exp3_date: 'أغسطس 2023 — مايو 2024',
    exp3_role: 'مهندس منصات أول – مهندس سحابة أول',
    exp3_org: 'B.Tech / blabs',
    exp3_b1: 'أتمتّ إنشاء البنية التحتية وإدارتها على Azure وAWS باستخدام Terraform، بما في ذلك عناقيد AKS على Azure.',
    exp3_b2: "أدرت نشر التطبيقات على AKS وRed Hat OpenShift وطوّرت خطوط CI/CD باستخدام Jenkins لبيئات متعددة.",
    exp3_b3: "أدرت عناقيد Nutanix HCI عبر Prism، بما يشمل الحوسبة والتخزين والشبكات وسلامة العناقيد وحماية البيانات والتعافي من الكوارث بين المواقع.",
    exp3_b4: "أدرت Microsoft 365 وExchange Online وSharePoint وTeams وIntune مع تكامل هجين مع SCCM.",
    exp3_b5: "راقبت التطبيقات والبنية التحتية وتوافر المواقع باستخدام Datadog وأعددت تقارير التشغيل.",
    exp4_date: 'مارس 2022 — يوليو 2023',
    exp4_role: 'مدير أنظمة أول',
    exp4_org: 'B.Tech / blabs',
    exp4_b1: "أدرت عناقيد Nutanix HCI وموارد Microsoft Azure.",
    exp4_b2: "هيّأت وأدرت بيئات المحاكاة الافتراضية باستخدام Microsoft Hyper-V وVMware vSphere.",
    exp4_b3: "هيّأت وحدات تخزين Dell EMC Data Domain وQNAP لمستودعات النسخ الاحتياطي ومشاركة الملفات، وأدرت Veeam Backup & Replication للأنظمة الحيوية.",
    exp4_b4: "أدرت Microsoft 365 وExchange Online وSharePoint وTeams، وتولّيت إدارة Active Directory وDNS وDHCP وSCCM وRADIUS.",
    exp5_date: 'ديسمبر 2020 — فبراير 2022',
    exp5_role: 'مدير أنظمة تقنية المعلومات',
    exp5_org: 'مجموعة الرباط للأعمال',
    exp5_b1: "أدرت VMware vSphere وvCenter، بما في ذلك جدولة الموارد الموزعة (DRS) والتوافر العالي (HA) وتحمّل الأعطال.",
    exp5_b2: "أدرت Active Directory وDNS وDHCP وخدمات تحديث Windows Server ‏(WSUS) وخدمات نشر Windows ‏(WDS).",
    exp5_b3: "أدرت Veeam Backup & Replication ووحدات التخزين الشبكي QNAP NAS لمستودعات النسخ الاحتياطي ومشاركة الملفات.",
    exp5_b4: "أدرت جدران حماية FortiGate في المقر الرئيسي ومركز الاتصال، ونفّذت البنية التحتية السلبية للشبكة في The Yard Mall وربطته بالمقر الرئيسي.",
    exp5_b5: "أدرت أنظمة المراقبة بالكاميرات في فروع صيدليات صحة.",
    exp6_date: 'مايو 2017 — نوفمبر 2020',
    exp6_role: 'أخصائي تقنية المعلومات',
    exp6_org: 'AIC Steel',
    exp6_b1: "أدرت Active Directory وDNS وDHCP وSCCM وخدمات الملفات والطباعة في Windows.",
    exp6_b2: "أدرت Microsoft Exchange Server وهيّأت بيئات المحاكاة الافتراضية باستخدام Microsoft Hyper-V.",
    exp6_b3: "أدرت جدران حماية FortiGate ونقاط الوصول اللاسلكية من Cisco والنسخ الاحتياطي باستخدام Acronis وحلول التخزين من QNAP.",
    edu_date: '2009 — 2013 · التعليم',
    edu_role: 'بكالوريوس الحاسبات والمعلومات — تكنولوجيا المعلومات',
    edu_org: 'جامعة المنوفية · مصر',
    sec_proj: 'أبرز الأعمال',
    p1_t: 'منصة Jenkins DevSecOps القياسية',
    badge_prod: 'التعاونية',
    p1_d: 'توحيد البناء والاختبار والفحص الأمني والنشر والتراجع لتطبيقات Java و.NET وSpring Boot وReact وNext.js وNode.js وWebMethods مع تكامل Bitbucket وJira وSonarQube Enterprise وNexus.',
    p2_t: 'أتمتة CI/CD للتطبيقات والجوال وAKS',
    badge_seu: 'SEU',
    p2_d: 'أنشأت خطوط Azure DevOps لأحمال Kubernetes والأجهزة الافتراضية، وأتمتُّ بناء تطبيقات Flutter وتوقيعها ونشرها عبر ثلاثة متاجر. جهّزت AKS باستخدام Terraform وأتمتُّ تهيئة البيئات باستخدام Ansible وراقبت الأداء باستخدام Dynatrace.',
    p3_t: 'البنية السحابية وKubernetes وHCI الهجين',
    badge_btech: 'B.Tech / blabs',
    p3_d: 'استخدمت Terraform لتجهيز بنية Azure وAWS، بما فيها عناقيد AKS على Azure. أدرت نشر التطبيقات على Red Hat OpenShift وعناقيد Nutanix Prism HCI مع التعافي من الكوارث بين المواقع، وراقبت التوافر عبر Datadog.',
    p4_t: 'المحاكاة الافتراضية والنسخ الاحتياطي والشبكات',
    badge_ent: 'متعدد المواقع',
    p4_d: 'بناء وتشغيل مجموعات VMware vSphere/vCenter عالية التوفر، وحلول النسخ الاحتياطي Veeam وData Domain وQNAP، وجدران حماية FortiGate.',
    proj_meta_req: 'مشروع إنتاجي · تفاصيل المعمارية متاحة عند الطلب',
    sec_certs: 'الشهادات المعتمدة',
    st1_t: 'الأساسيات',
    st1_s: 'CCNA · MCSA · VCP',
    st2_t: 'البنية الهجينة',
    st2_s: 'NCA · NCP-MCI',
    st3_t: 'الشهادات السحابية',
    st3_s: 'AZ-104 · AWS',
    st4_t: 'المعمارية وK8s',
    st4_s: 'AZ-305 · CKA',
    st5_t: 'DevSecOps',
    st5_s: 'SAST · SCA · SBOM',
    road_cap: 'إدارة الأنظمة → مهندس سحابة ومنصات → مهندس DevOps وDevSecOps أول',
    ct_p: 'متاح لفرص مهندس DevOps وCloud وPlatform وDevSecOps أول في الرياض أو عن بُعد — ويسعدني دائماً الحديث حول CI/CD وKubernetes وأتمتة الأمان.',
    ct_copy: 'نسخ البريد',
    ft_built: 'صُمّم بالبكسل وYAML',
    ft_motto: 'أتمت بنظافة وأمّن مبكراً',
    copied_msg: 'تم نسخ البريد الإلكتروني!'
  }
};

let currentLang = 'en';

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  const langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.textContent = lang === 'en' ? 'ع' : 'EN';

  renderHeroName(lang);

  try { localStorage.setItem('lang', lang); } catch (e) {}
}

/* ==========================================================================
   Controls: Theme, Language, Mobile Menu, Copy Email
   ========================================================================== */
document.getElementById('themeBtn')?.addEventListener('click', () => {
  const root = document.documentElement;
  const isLight = root.getAttribute('data-theme') === 'light';
  if (isLight) {
    root.removeAttribute('data-theme');
    try { localStorage.setItem('theme', 'dark'); } catch (e) {}
  } else {
    root.setAttribute('data-theme', 'light');
    try { localStorage.setItem('theme', 'light'); } catch (e) {}
  }
});

document.getElementById('langBtn')?.addEventListener('click', () => {
  applyLang(currentLang === 'en' ? 'ar' : 'en');
});

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  navLinks.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Use the printable CV until the PDF is available on the static host.
document.querySelectorAll('[data-i18n="download_cv"]').forEach((link) => {
  link.addEventListener('click', async (event) => {
    event.preventDefault();
    try {
      const response = await fetch(link.href, { cache: 'no-store' });
      if (response.ok && response.headers.get('content-type')?.includes('application/pdf')) {
        const url = URL.createObjectURL(await response.blob());
        const download = document.createElement('a');
        download.href = url;
        download.download = link.getAttribute('href');
        download.click();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        return;
      }
    } catch {
      // Local previews can restrict fetch requests.
    }
    window.location.assign('cv.html');
  });
});

document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
  const toast = document.getElementById('toast');
  try {
    await navigator.clipboard.writeText(PROFILE_CONFIG.email);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = PROFILE_CONFIG.email;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  if (toast) {
    toast.textContent = I18N[currentLang].copied_msg;
    setTimeout(() => { toast.textContent = ''; }, 2400);
  }
});

/* ==========================================================================
   Procedural Pixel Skyline & Wave Divider
   ========================================================================== */
(function buildDecor() {
  const city = document.getElementById('city');
  if (city) {
    const heights = [36, 54, 42, 68, 30, 58, 46, 72, 34, 62, 48, 40, 66, 32, 56, 44, 70, 38, 60, 50, 42, 64, 34, 52, 46, 68, 36, 54];
    const colors = ['', 'b', 'g', 'a'];
    heights.forEach((h, i) => {
      const rack = document.createElement('div');
      rack.className = 'rack';
      rack.style.height = `${h}px`;
      const leds = Math.max(2, Math.floor(h / 18));
      for (let j = 0; j < leds; j++) {
        const led = document.createElement('i');
        const c = colors[(i + j) % colors.length];
        if (c) led.className = c;
        led.style.animationDelay = `${((i * 0.37 + j * 0.5) % 2.8).toFixed(2)}s`;
        rack.appendChild(led);
      }
      city.appendChild(rack);
    });
  }

  const wave = document.getElementById('waveDivider');
  if (wave) {
    const count = 38;
    for (let i = 0; i < count; i++) {
      const bar = document.createElement('i');
      bar.style.animationDelay = `${(i * 0.08).toFixed(2)}s`;
      wave.appendChild(bar);
    }
  }
})();

/* ==========================================================================
   Initialize
   ========================================================================== */
document.getElementById('year').textContent = new Date().getFullYear();
let savedLang = 'en';
try {
  const l = localStorage.getItem('lang');
  if (l === 'ar' || l === 'en') savedLang = l;
} catch (e) {}
applyLang(savedLang);
