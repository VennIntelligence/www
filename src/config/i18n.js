export const COPY = {
  nav: {
    en: {
      funding: 'Grants',
      projects: 'Projects',
      // 项目名对外一律用可读名称，Σ / Ω 只保留在项目页与文章内部作为品牌代号
      omega: 'Trigger Trade',
      sigma: 'Collective Intelligence',
      consultants: 'Consultants',
      blog: 'Blog',
    },
    zh: {
      funding: '资助',
      projects: '项目',
      // Trigger Trade 是产品名，中文版同样不翻译
      omega: 'Trigger Trade',
      sigma: '集体智能',
      consultants: '咨询',
      blog: '博客',
    },
  },
  hero: {
    en: {
      titleLines: ['Venn', 'Intelligence', 'Foundation'],
      // 首屏 slogan；页脚描述复用同一组文案（Footer.jsx）
      subtitleLines: [
        'We fund the infrastructure and frontier intelligence',
        'the next century will be built on,',
        'at the earliest stage.',
      ],
      socialTwitter: '@venn_foundation',
      socialEmail: 'contact@vennai.org',
      // Grants callout below the hero title (scrolls to #funding): kicker + title + terms line + CTA
      callout: {
        kicker: 'Now funding',
        title: 'Independent researchers and early-stage startups',
        facts: 'Grants of $1,000 to $10,000 · reviewed, then interviewed',
        cta: 'See the grants',
      },
    },
    zh: {
      titleLines: ['文氏智能基金会'],
      subtitleLines: [
        '我们在最早期资助',
        '下一个世纪赖以建立的基础设施与前沿智能',
      ],
      socialTwitter: '@venn_foundation',
      socialEmail: 'contact@vennai.org',
      callout: {
        kicker: '正在资助',
        title: '独立研究者与早期初创公司',
        facts: '单笔 1,000 至 10,000 美元 · 先审核，再面试',
        cta: '了解资助',
      },
    },
  },
  // Grants section (second screen, right after Hero); the hero callout and bottom scroll button jump here
  funding: {
    en: {
      scrollCta: 'Apply for funding',
      kicker: 'Grants',
      headingLines: ['We are funding the next era’s', 'intelligence infrastructure'],
      subtitle: 'Direct support for competitive independent researchers and early-stage startups. Every application is read by a person, and shortlisted applicants are interviewed before any decision.',
      facts: [
        { label: 'Per grant', amount: { prefix: '$', suffix: '' } },
        { label: 'Who it’s for', value: 'Independent researchers · Early-stage startups' },
        { label: 'How we decide', value: 'Reviewed, then interviewed' },
      ],
      cta: 'Apply online',
    },
    zh: {
      scrollCta: '申请资助',
      kicker: '资助',
      headingLines: ['我们正在资助', '下一个时代的智能基础设施'],
      subtitle: '直接支持有竞争力的独立研究者与早期初创公司。每份申请都由人认真阅读，进入候选的申请者会先面试，再做决定。',
      facts: [
        { label: '单笔资助', amount: { prefix: '', suffix: '美元' } },
        { label: '资助对象', value: '独立研究者 · 早期初创公司' },
        { label: '评审方式', value: '先审核，再面试' },
      ],
      cta: '在线申请',
    },
  },
  // Grant application form (/apply); `{n}`-style placeholders are filled by formatCopy()
  apply: {
    en: {
      eyebrow: 'Grant application',
      titleLines: ['Apply for a grant', '$1,000 to $10,000'],
      lead: 'For competitive independent researchers and early-stage startups. Every applicant is reviewed, and shortlisted applicants are interviewed before any decision.',
      policies: [
        'We never charge application fees.',
        'If you have not heard back within 4 weeks, the application was not selected.',
      ],
      sections: { github: 'GitHub', you: 'About you', work: 'Your work', ask: 'The ask' },
      github: {
        note: 'Sign in with GitHub so we know the account is yours. We review your public GitHub work as part of eligibility. No permissions are requested; we only see your public profile.',
        connect: 'Connect GitHub',
        checking: 'Checking your GitHub account…',
        switch: 'Switch account',
        eligible: 'Connected. Continue with the form below.',
        ineligible: 'Signed in, but your GitHub account does not meet our current requirements for this grant, so the form stays locked.',
        // Overlay on the blurred form until GitHub is connected
        unlock: 'Connect your GitHub account to unlock the application form.',
        stats: { repoCount: 'Owned public repos', avgStars: 'Average stars', maxStars: 'Top repo stars' },
      },
      githubErrors: {
        not_configured: 'GitHub sign-in is temporarily unavailable. Please email contact@vennai.org.',
        denied: 'GitHub sign-in was cancelled.',
        state_mismatch: 'The GitHub sign-in expired or was interrupted. Please connect again.',
        exchange_failed: 'GitHub sign-in failed. Please connect again.',
        github_unavailable: 'GitHub could not be reached. Please try again in a few minutes.',
        rate_limited: 'Too many requests from this network. Please wait a minute and reload.',
        network: 'Could not reach the server. Check your connection and reload.',
      },
      fields: {
        name: { label: 'Full name', placeholder: 'Ada Lovelace' },
        email: { label: 'Email', placeholder: 'you@example.com' },
        applicantType: { label: 'Applying as', options: { researcher: 'Independent researcher', startup: 'Early-stage startup' } },
        repoChoice: { label: 'Project repository', placeholder: 'Choose a repository', other: 'Other repository URL…', help: 'Your main project.' },
        repoUrl: { label: 'Repository URL', placeholder: 'https://github.com/owner/repo', help: 'A repository you own or contribute to, e.g. under your organization.' },
        result: { label: 'One result you already have', placeholder: 'A benchmark, a shipped feature, a paper, users — something concrete and checkable.' },
        grantUse: { label: 'What exactly will the grant buy', placeholder: 'Compute hours, hardware, a month of full-time work — be specific.' },
        amount: { label: 'Requested amount (USD)', placeholder: '5000', help: 'Whole dollars, $1,000 to $10,000.' },
        videoUrl: { label: 'Video pitch', placeholder: 'https://www.loom.com/share/...', help: 'At most 2 minutes. YouTube, Loom or Vimeo link.' },
        referrer: { label: 'Referred by', placeholder: 'Name and contact', help: 'Who pointed you to us, if anyone.' },
      },
      optional: 'Optional',
      counter: '{count} / {max}',
      fieldErrors: {
        required: 'Required.',
        too_long: 'Too long.',
        invalid: {
          email: 'Enter a valid email address.',
          repoUrl: 'Use a link like https://github.com/owner/repo.',
          amount: 'Enter a whole number from 1000 to 10000.',
          videoUrl: 'Use a YouTube, Loom or Vimeo link.',
        },
      },
      verify: {
        checking: 'Checking…',
        repoOk: '✓ {name}',
        relation: { owner: 'verified owner', contributor: 'verified contributor' },
        videoOk: '▶ {title}',
        videoOkUntitled: '▶ Video found',
      },
      errors: {
        invalid_repo_url: 'That is not a GitHub repository link.',
        repo_not_found: 'Repository not found, or it is private.',
        repo_fork: 'This repository is a fork. Link the original project.',
        repo_not_contributor: 'Your GitHub account is neither the owner nor a contributor of this repository.',
        not_signed_in: 'Your GitHub session has expired. Connect GitHub again above.',
        not_eligible: 'Your GitHub account does not meet our current requirements for this grant.',
        duplicate_github: 'An application from this GitHub account was received in the last 30 days.',
        github_unavailable: 'GitHub could not be reached. Please try again in a few minutes.',
        video_invalid_url: 'Use a YouTube, Loom or Vimeo link.',
        video_not_found: 'We could not open this video. Check that it is public.',
        turnstile_failed: 'The security check failed. Please complete it again.',
        rate_limited: 'Too many attempts from this network. Please try again tomorrow.',
        duplicate_email: 'An application from this email was received in the last 30 days.',
        invalid_fields: 'Please fix the highlighted fields.',
        not_configured: 'Applications are temporarily unavailable. Please email contact@vennai.org.',
        network: 'Could not reach the server. Check your connection and try again.',
        turnstile_pending: 'Complete the security check above.',
      },
      loadError: 'The application form could not be loaded. Please email contact@vennai.org.',
      submit: 'Submit application',
      submitting: 'Submitting…',
      done: {
        title: 'Application received',
        body: 'Thank you. We review every application. Shortlisted applicants are contacted for an interview; if you have not heard back within 4 weeks, the application was not selected.',
        back: 'Back to home',
      },
    },
    zh: {
      eyebrow: '资助申请',
      titleLines: ['申请资助', '1,000 至 10,000 美元'],
      lead: '面向有竞争力的独立研究者与初创公司。每份申请都会被审阅，进入候选的申请者会先面试，再做决定。',
      policies: [
        '我们从不收取任何申请费。',
        '如果 4 周内没有收到回复，说明本次申请未被选中。',
      ],
      sections: { github: 'GitHub', you: '关于你', work: '你的工作', ask: '申请内容' },
      github: {
        note: '请用 GitHub 登录，以确认账号属于你本人。资格审核会参考你在 GitHub 上公开的工作。我们不申请任何权限，只能看到你的公开资料。',
        connect: '连接 GitHub',
        checking: '正在检查你的 GitHub 账号…',
        switch: '切换账号',
        eligible: '已连接，请继续填写下方表单。',
        ineligible: '登录成功，但你的 GitHub 账号暂不符合本次资助的要求，暂时无法填写申请表。',
        unlock: '连接 GitHub 账号后即可解锁申请表。',
        stats: { repoCount: '名下公开仓库', avgStars: '平均星数', maxStars: '最高仓库星数' },
      },
      githubErrors: {
        not_configured: 'GitHub 登录暂不可用，请发送邮件至 contact@vennai.org。',
        denied: '你取消了 GitHub 登录。',
        state_mismatch: 'GitHub 登录已过期或被中断，请重新连接。',
        exchange_failed: 'GitHub 登录失败，请重新连接。',
        github_unavailable: '暂时无法连接 GitHub，请几分钟后再试。',
        rate_limited: '该网络的请求过于频繁，请稍等一分钟后刷新。',
        network: '无法连接服务器，请检查网络后刷新。',
      },
      fields: {
        name: { label: '姓名', placeholder: '张三' },
        email: { label: '邮箱', placeholder: 'you@example.com' },
        applicantType: { label: '申请身份', options: { researcher: '独立研究者', startup: '早期初创公司' } },
        repoChoice: { label: '项目仓库', placeholder: '选择一个仓库', other: '其他仓库链接…', help: '你的主要项目。' },
        repoUrl: { label: '仓库链接', placeholder: 'https://github.com/owner/repo', help: '你拥有或参与贡献的仓库，例如组织名下的仓库。' },
        result: { label: '一个你已经拿到的成果', placeholder: '一个基准成绩、一个已上线的功能、一篇论文、真实用户——具体且可核实。' },
        grantUse: { label: '这笔资助具体买什么', placeholder: '算力时长、硬件、一个月全职投入——越具体越好。' },
        amount: { label: '申请金额（美元）', placeholder: '5000', help: '整数美元，1,000 至 10,000。' },
        videoUrl: { label: '视频介绍', placeholder: 'https://www.loom.com/share/...', help: '不超过 2 分钟。YouTube、Loom 或 Vimeo 链接。' },
        referrer: { label: '推荐人', placeholder: '姓名与联系方式', help: '如有人推荐你来申请，请注明。' },
      },
      optional: '选填',
      counter: '{count} / {max}',
      fieldErrors: {
        required: '必填。',
        too_long: '内容过长。',
        invalid: {
          email: '请输入有效的邮箱地址。',
          repoUrl: '请使用 https://github.com/owner/repo 形式的链接。',
          amount: '请输入 1000 至 10000 之间的整数。',
          videoUrl: '请使用 YouTube、Loom 或 Vimeo 链接。',
        },
      },
      verify: {
        checking: '正在核验…',
        repoOk: '✓ {name}',
        relation: { owner: '已核验：所有者', contributor: '已核验：贡献者' },
        videoOk: '▶ {title}',
        videoOkUntitled: '▶ 已找到视频',
      },
      errors: {
        invalid_repo_url: '这不是一个 GitHub 仓库链接。',
        repo_not_found: '仓库不存在，或者是私有仓库。',
        repo_fork: '该仓库是 fork，请填写原始项目。',
        repo_not_contributor: '你的 GitHub 账号既不是该仓库的所有者，也不是贡献者。',
        not_signed_in: 'GitHub 登录已过期，请在上方重新连接 GitHub。',
        not_eligible: '你的 GitHub 账号暂不符合本次资助的要求。',
        duplicate_github: '该 GitHub 账号在最近 30 天内已提交过申请。',
        github_unavailable: '暂时无法连接 GitHub，请几分钟后再试。',
        video_invalid_url: '请使用 YouTube、Loom 或 Vimeo 链接。',
        video_not_found: '无法打开该视频，请确认视频是公开的。',
        turnstile_failed: '安全验证未通过，请重新完成验证。',
        rate_limited: '该网络的提交次数过多，请明天再试。',
        duplicate_email: '该邮箱在最近 30 天内已提交过申请。',
        invalid_fields: '请修正标出的字段。',
        not_configured: '申请暂时无法提交，请发送邮件至 contact@vennai.org。',
        network: '无法连接服务器，请检查网络后重试。',
        turnstile_pending: '请先完成上方的安全验证。',
      },
      loadError: '申请表加载失败，请发送邮件至 contact@vennai.org。',
      submit: '提交申请',
      submitting: '正在提交…',
      done: {
        title: '申请已收到',
        body: '感谢申请。每份申请我们都会审阅，进入候选的申请者会收到面试邀请；如果 4 周内没有收到回复，说明本次申请未被选中。',
        back: '返回首页',
      },
    },
  },
  sigma: {
    en: {
      headingLines: {
        /* 桌面端（≥768px）：3 行，标准排版 */
        lg: [
          'Building the next-gen',
          'infrastructure protocol for',
          'human collective intelligence',
        ],
        /* 手机端（<768px）：4 行，每行更短避免单词截断 */
        sm: [
          'Building the',
          'next-gen infrastructure',
          'protocol for human',
          'collective intelligence',
        ],
      },
      manifesto: 'The internet connected 5 billion people, but it never made us collectively smarter. Social platforms became attention extraction machines — algorithms optimize for dwell time, not cognitive growth. Misinformation spreads 6x faster than truth.',
      manifestoHighlight: 'Project Σ believes this is not a failure of human nature, but a failure of infrastructure.',
      pillarTitle: 'Four Pillars',
      pillars: [
        {
          icon: 'Ⅰ',
          title: 'Proof of Humanity',
          desc: 'Zero-knowledge proof of unique personhood — without revealing identity. Anti-Sybil, anti-bribery, cryptographically guaranteed.',
        },
        {
          icon: 'Ⅱ',
          title: 'The Σ Engine',
          desc: 'Information-theoretic evaluation of every message\'s true contribution to collective intelligence. Shannon\'s entropy × Vygotsky\'s ZPD.',
        },
        {
          icon: 'Ⅲ',
          title: 'Cognitive Topology',
          desc: 'Multi-dimensional cognitive space where content flows from high to low potential — a self-organizing field of knowledge.',
        },
        {
          icon: 'Ⅳ',
          title: 'Bazaar of Currencies',
          desc: 'Fork your own tribe, issue your own token. Wisdom has a price — and the free market discovers it in real time.',
        },
      ],
      ctaReadMore: 'Read More',
    },
    zh: {
      headingLines: [
        '打造下一代',
        '人类智慧传播的',
        '基础设施协议',
      ],
      manifesto: '互联网连接了 50 亿人，却没有让我们变得更聪明。社交平台成了注意力的榨取机器——算法优化的是你的停留时长，而非认知成长。虚假信息的传播速度是真实信息的 6 倍。',
      manifestoHighlight: 'Project Σ 认为，这不是人性的失败，而是基础设施的失败。',
      pillarTitle: '四大支柱',
      pillars: [
        {
          icon: 'Ⅰ',
          title: '真人屏障',
          desc: '零知识证明级别的真人验证——确认你是真人，但不知道你是谁。抗女巫攻击、抗贿选，密码学保证。',
        },
        {
          icon: 'Ⅱ',
          title: '智慧熵引擎',
          desc: '用信息论评估每条内容对集体智慧的真正贡献。Shannon 信息熵 × Vygotsky 最近发展区。',
        },
        {
          icon: 'Ⅲ',
          title: '认知拓扑网络',
          desc: '多维认知空间，内容像水一样从高势能流向低势能——自组织的知识场。',
        },
        {
          icon: 'Ⅳ',
          title: '多部落代币经济',
          desc: 'Fork 你自己的部落，发行你自己的代币。智慧有价，自由市场实时发现。',
        },
      ],
      ctaReadMore: '查看详情',
    },
  },
  omega: {
    en: {
      headingLines: {
        /* 桌面端（≥768px）：3 行，保留戏剧节奏 */
        lg: [
          'Winning curves are everywhere',
          'The failed experiments',
          'never are',
        ],
        /* 手机端（<768px）：4 行，每行更短避免溢出 */
        sm: [
          'Winning curves',
          'are everywhere',
          'The failed experiments',
          'never are',
        ],
      },
      subtitle: 'Every strategy on sale shows you one thing: the final curve going up. What actually decides whether a system survives is everything that never gets shown — the half-finished intermediate findings, the hypotheses that got falsified, the sessions that closed at a loss. That is exactly what we sell: the complete archive of intermediate and negative results.',
      manifesto: 'Every serious team keeps their real system locked away. What makes it to market — the tutorials, the pre-built strategies, the polished dashboards — hands you conclusions with no evidence attached. How well the model is actually calibrated, which alpha collapsed out-of-sample, which direction the data falsified, what exactly went wrong in the losing sessions: none of it is ever written down for you.',
      manifestoHighlight: 'Project Ω is the first to invert that. What you buy is the intermediate and negative results themselves: the calibration curve at ECE 0.019, the short book retired at profit factor 0.61, the 11 post-mortems behind a −21.61 session, the failed rounds inside 24 model iterations — all kept exactly as they were recorded.',
      pillarTitle: 'What the archive contains',
      pillars: [
        {
          icon: 'Ⅰ',
          title: 'Calibration, not win rate',
          desc: 'Out-of-sample calibration across a million blind rows, ECE 0.019. Not "the backtest made money" — when the model says 70%, it really is 70%. The hardest available rebuttal to overfitting.',
        },
        {
          icon: 'Ⅱ',
          title: 'The direction that got falsified',
          desc: 'Counterfactual dissection of 141 live trades: LONG profit factor 2.19, SHORT 0.61. The entire short book was retired. One direction killed by data is worth more than ten untested ideas.',
        },
        {
          icon: 'Ⅲ',
          title: 'The loss post-mortems',
          desc: 'The session that closed at −21.61 net, shipped with 11 per-leg attribution reports. Losses are not deleted history here — they are the object of study, and that is what makes the wins believable.',
        },
        {
          icon: 'Ⅳ',
          title: 'Out-of-sample discipline',
          desc: 'Every parameter passes a triptych — arm EV curves, per-coin optima, out-of-sample validation — and ships only at OOS P(>0) = 0.82. Stop levels are not drawn by gut feel.',
        },
      ],
      cta: 'Book a consultation',
    },
    zh: {
      headingLines: [
        '漂亮的曲线很多',
        '中间结果和负结果',
        '从来不卖',
      ],
      subtitle: '所有在售的策略，只给你看最后那条向上的曲线。真正决定一个系统能不能活下来的，是那些从不展示的东西：半成品的中间结论、被证伪的假设、亏掉的那几场复盘。我们卖的正是这些——完整的中间结果与负结果档案。',
      manifesto: '每个认真的团队都把真正的系统锁起来。流出来的——教程、预制策略、精心打磨的 Dashboard——只给结论，不给证据：模型到底校准到什么程度、哪条 alpha 在样本外崩掉、哪个方向被数据否掉、亏损那几场究竟错在哪里，从来不写给你看。',
      manifestoHighlight: 'Project Ω 是第一个反过来做的。你买到的就是中间结果与负结果本身：ECE 0.019 的校准曲线、利润因子 0.61 因而被停用的空头、净亏 21.61 那一场的 11 份复盘、24 轮模型迭代里失败的那些轮次——全部按当时的样子留档。',
      pillarTitle: '档案里有什么',
      pillars: [
        {
          icon: 'Ⅰ',
          title: '校准，而不是胜率',
          desc: '百万行盲测上的样本外校准曲线，ECE 0.019。不是「回测很赚」，而是模型说 70% 的时候真的就是 70%——对过拟合最硬的一种反驳。',
        },
        {
          icon: 'Ⅱ',
          title: '被证伪的那个方向',
          desc: '141 笔实盘的反事实拆解：多头利润因子 2.19，空头 0.61，于是整条空头线被停用。一个被数据否掉的方向，比十个没验证过的想法更值钱。',
        },
        {
          icon: 'Ⅲ',
          title: '亏损复盘',
          desc: '净亏 21.61 的那一场，配 11 份逐腿归因报告。亏损在这里不是要删掉的历史，而是研究对象——这正是让盈利记录可信的原因。',
        },
        {
          icon: 'Ⅳ',
          title: '参数的样本外纪律',
          desc: '每个参数都要过参数臂 EV 曲线、逐币最优臂、样本外验证三联，样本外 P(>0) = 0.82 才允许上线。止损线不是拍脑袋画出来的。',
        },
      ],
      cta: '预约咨询',
    },
  },
  consultants: {
    en: {
      sectionTitle: 'Consulting',
      name: 'Founder',
      tags: ['PhD of money', 'Life hacker', 'Unix old soul'],
      bio1: 'Retired at 28, Now back to fix the internet.',
      bio2: 'Independent advisor under a pseudonym.',
      tiers: [
        {
          label: 'Invite Rate',
          name: 'Private Invite Rate',
          price: '$100',
          duration: '/ hour',
          summary: 'The same formal consulting session, unlocked by a private invite code.',
          features: ['Same scope as the full consulting session', 'Private promotion code required at checkout', 'Limited distribution for friends and close referrals'],
          note: 'If you do not have a code, book the standard rate.',
          button: 'Use Invite Rate',
        },
        {
          label: 'Standard Rate',
          name: 'Formal Consulting',
          price: '$1000',
          duration: '/ hour',
          summary: 'The default booking path for the full consulting engagement.',
          features: ['Full Google Meeting replay', 'Requires signing legal documents', 'Formal and comprehensive deep dive'],
          note: 'Public checkout. No invite code required.',
          button: 'Book Standard Rate',
        }
      ],
      checkout: {
        loadingInvite: 'Opening invite checkout...',
        loadingStandard: 'Opening standard checkout...',
        error: 'Checkout is temporarily unavailable. Please email contact@vennai.org.',
      },
    },
    zh: {
      sectionTitle: '咨询服务',
      name: '创始人',
      tags: ['PhD of money', 'Life hacker', 'Unix old soul'],
      bio1: '28岁退休，现在回来修复互联网',
      bio2: '以化名提供独立咨询',
      tiers: [
        {
          label: '邀请码价',
          name: '私密邀请码价',
          price: '$100',
          duration: '/ 小时',
          summary: '和正式咨询是同一项服务，只是通过私密邀请码解锁折扣价格。',
          features: ['服务范围与正式咨询一致', '结账时需要输入私密折扣码', '只面向朋友与近距离转介绍限量发放'],
          note: '如果你没有邀请码，请直接走标准价预约。',
          button: '使用邀请码价',
        },
        {
          label: '标准价',
          name: '正规咨询',
          price: '$1000',
          duration: '/ 小时',
          summary: '这是完整正式咨询的默认预约入口。',
          features: ['完整的 Google Meeting 回放', '要求签署相关法律文件', '正式且全方位的深度探讨'],
          note: '公开结账，无需邀请码。',
          button: '预约标准价',
        }
      ],
      checkout: {
        loadingInvite: '正在打开邀请码结账...',
        loadingStandard: '正在打开标准价结账...',
        error: '暂时无法打开结账页面，请发送邮件到 contact@vennai.org。',
      },
    },
  },
  blog: {
    en: {
      title: 'Blog',
      subtitle: 'Thoughts & Announcements',
      readMore: 'Read More',
      backToList: 'Back to Blog',
    },
    zh: {
      title: '博客',
      subtitle: '思考与公告',
      readMore: '阅读全文',
      backToList: '返回博客',
    },
  },
  footer: {
    en: {
      email: 'contact@vennai.org',
      omega: 'Omega',
      blog: 'Blog',
      twitter: '@venn_foundation',
      company: 'Venn Intelligence Foundation LLC',
      companyMeta: ' · EST. 2026 · Wyoming, USA',
      copyright: '© 2026 Venn Intelligence Foundation LLC',
    },
    zh: {
      email: 'contact@vennai.org',
      omega: '产品',
      blog: '博客',
      twitter: '@venn_foundation',
      company: 'Venn Intelligence Foundation LLC',
      companyMeta: ' · 成立于 2026 · 美国怀俄明州',
      copyright: '© 2026 Venn Intelligence Foundation LLC',
    },
  },
};

/** Fill `{key}` placeholders in a copy string, e.g. formatCopy('★ {stars}', { stars: 12 }). */
export function formatCopy(template, vars) {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
}
