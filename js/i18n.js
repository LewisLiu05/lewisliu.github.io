/**
 * i18n — Bilingual content (Chinese / English)
 * All translatable strings for the personal website of Lewis Liu
 */

const i18n = {
    zh: {
        // Nav
        'nav-about': '关于',
        'nav-education': '教育背景',
        'nav-experience': '实习经历',
        'nav-projects': '项目经历',
        'nav-skills': '技能',

        // Hero
        'hero-subtitle': '香港中文大学（深圳）· 金融工程（量化金融方向）',
        'hero-location': '深圳，中国',

        // About
        'about-title': '关于我',
        'about-text': '我是刘炯（Lewis Liu），目前就读于香港中文大学（深圳），主修金融工程（量化金融方向）。我对量化金融、数据分析和投资管理充满热情，致力于将编程技能与金融理论相结合，探索数据驱动的投资决策方法。在校期间，我积极参与课程项目、商赛和实习，积累了丰富的实践经验。',

        // Education
        'education-title': '教育背景',
        'edu-badge': '在读',
        'edu-school': '香港中文大学（深圳）',
        'edu-major': '金融工程（量化金融方向）· 本科',
        'edu-courses-label': '主修课程：',
        'edu-courses': '投资分析与组合管理、计量经济学、计算机理论（Python）、计算机实验（Python）、财务管理、微观经济学、宏观经济学、会计学引论、金融学基础、常微分方程、概率论与数理统计、离散数学、学术英语',
        'edu-honor-label': '所获荣誉：',
        'edu-honor': '特别奖助金（学勤入学奖学金，3万元/年）',
        'edu-nus': '新加坡国立大学 (NUS)',
        'edu-nus-program': 'FASStrack Asia 2025 · 访问学生',
        'edu-nus-desc': '修读《环球视角下的华人经济史》，通过案例研究与实地田野调查方法，深入了解新加坡华人对当地经济活动的影响。结课论文获A等级。',

        // Experience
        'experience-title': '实习经历',
        'exp2-company': '兴业金融租赁有限责任公司（北京）',
        'exp2-role': '营销管理部 · 实习生',
        'exp2-desc1': '同业数据分析：采用Excel对同业投放情况进行透视分析与数值比较；自主开发同业分析报告智能分析程序并接入大模型API，可对已有的xlsx文件进行自动可视化分析并产出报告，将报告产出时间缩短至数分钟',
        'exp2-desc2': '行业研究报告：对各租赁行业历史与近期租赁事件在同业竞争与同业投放上进行统计描述，结合前台业务部门反馈，撰写行业投放需求与可行性报告',
        'exp1-company': '滨州农商银行总行（滨州）',
        'exp1-role': '营业部 · 实习生',
        'exp1-desc1': '数据跟踪与分析：整理每日柜面与非柜面营业数据，使用Excel对工作日各时段客户流量与交易金额进行分析，优化高峰时期人员配置；与贷款客户经理合作，通过对近期贷款客户的特征分析，进一步确定目标客户人群，实现精准营销',
        'exp1-desc2': '营销与宣传：陪同部门主管走访对公客户，为不同企业提供改进建议书；在周年庆营销活动中承担海报设计、舞台设计与布置、奖品采购等职能，促成活动完满成功',

        // Projects
        'projects-title': '项目与竞赛经历',
        'projects-course': '课程项目',
        'projects-competition': '商赛经历',

        'proj1-title': '中国股票市场当前泡沫的实证分析',
        'proj1-type': '个人项目',
        'proj1-desc': '将当前我国市场表现与2015年泡沫及2021年泡沫相比较，使用Stata实现对期末期初交易量比、上证指数变化、融资融券余额比率、新发行股票型基金规模、CSI 300 ERP、代表股股价变化等核心指标的定量对比，绘制时间序列趋势图，证明当前泡沫的存在并对泡沫所处位置进行分析。',

        'proj2-title': '中国主板市场近六年的CAPM实证检验',
        'proj2-type': '个人项目',
        'proj2-desc': '采用Fama-MacBeth方法使用Stata进行分析：将样本分为两段，前半段用于估计个股Beta（OLS回归）并构建组合，后半段用于计算组合的平均超额收益并进行横截面回归。绘制组合周超额收益率与Beta的散点图并添加CAPM理论线，判断Alpha套利机会，检验CAPM在中国主板市场的适用性。',

        'proj3-title': '校园新餐饮店铺开设可行性报告',
        'proj3-type': '项目组长',
        'proj3-desc': '设计调查问卷调研目标人群预期消费频次与客单价；对近年学生人数变化进行回归分析以预测未来需求增长；使用假设数据计算NPV、WACC、IRR等核心指标并进行稳健性分析；从市场风险、行业风险、经营风险三个维度分析实施可行性。',

        'comp1-title': 'CGMA商业精英国际挑战赛',
        'comp1-role': '组员',
        'comp1-desc': '对目标企业财报数据进行计算加工并与相似企业数据进行对比，归纳目标企业的经营特点，为其他成员的论述提供底层数据支持；与其他成员合作完成项目设计，负责项目PPT与底稿的校对审核工作，保障项目成果的可信度。',

        // Skills
        'skills-title': '技能与证书',
        'skill-lang': '语言能力',
        'skill-native': '母语',
        'skill-fluent': '流利',
        'skill-basic': '基础',
        'skill-tech': '专业技能',
        'skill-stata': '计量经济分析',
        'skill-ppt': '演示设计与制作',
        'skill-cert': '资格证书',
        'cert-name': '基金从业资格证书',

        // Footer
        'footer-rights': '保留所有权利。',
        'footer-built': '用 ❤️ 构建 · 托管于 GitHub Pages'
    },

    en: {
        // Nav
        'nav-about': 'About',
        'nav-education': 'Education',
        'nav-experience': 'Experience',
        'nav-projects': 'Projects',
        'nav-skills': 'Skills',

        // Hero
        'hero-subtitle': 'The Chinese University of Hong Kong, Shenzhen · Financial Engineering (Quantitative Finance)',
        'hero-location': 'Shenzhen, China',

        // About
        'about-title': 'About Me',
        'about-text': 'I am Liu Jiong (Lewis Liu), currently studying at The Chinese University of Hong Kong, Shenzhen, majoring in Financial Engineering (Quantitative Finance). I am passionate about quantitative finance, data analysis, and investment management, dedicated to combining programming skills with financial theory to explore data-driven investment decision-making. During my studies, I actively participate in course projects, business competitions, and internships, accumulating rich practical experience.',

        // Education
        'education-title': 'Education',
        'edu-badge': 'Current',
        'edu-school': 'The Chinese University of Hong Kong, Shenzhen',
        'edu-major': 'Financial Engineering (Quantitative Finance) · Undergraduate',
        'edu-courses-label': 'Core Courses: ',
        'edu-courses': 'Investment Analysis and Portfolio Management, Econometrics, Computer Theory (Python), Computational Laboratory (Python), Financial Management, Microeconomics, Macroeconomics, Introduction to Accounting, Foundation of Finance, Ordinary Differential Equations, Probability and Statistics, Discrete Mathematics, Academic English',
        'edu-honor-label': 'Honors: ',
        'edu-honor': 'Diligentia Enrollment Scholarship (30,000 CNY/year)',
        'edu-nus': 'National University of Singapore (NUS)',
        'edu-nus-program': 'FASStrack Asia 2025 · Visiting Student',
        'edu-nus-desc': 'Studied "Chinese Economic History in a Global Context," gaining deep understanding of the profound influence of Singaporean Chinese on local economic activities through case studies and fieldwork. Final paper received an A grade.',

        // Experience
        'experience-title': 'Internship Experience',
        'exp2-company': 'Industrial Bank Financial Leasing Co., Ltd. (Beijing)',
        'exp2-role': 'Marketing Management Department · Intern',
        'exp2-desc1': 'Peer Data Analysis: Conducted pivot analysis and numerical comparison of peer investment activities using Excel; independently developed an intelligent analysis program for peer analysis reports integrating a large model API, enabling automatic visual analysis of existing .xlsx files and report generation, reducing report generation time to just a few minutes.',
        'exp2-desc2': 'Industry Research Reports: Conducted statistical descriptions of historical and recent leasing events across various leasing sectors, focusing on peer competition and investment activities; drafted reports on industry investment demand and feasibility based on feedback from front-end business departments.',
        'exp1-company': 'Head Office of Binzhou Rural Commercial Bank (Binzhou)',
        'exp1-role': 'Business Department · Intern',
        'exp1-desc1': 'Data Tracking & Analysis: Organized daily counter and non-counter business data, analyzed customer traffic and transaction amounts on working days using Excel, and optimized staffing during peak periods; collaborated with loan customer managers to further identify target customer groups through analyzing the characteristics of recent loan customers, achieving precision marketing.',
        'exp1-desc2': 'Marketing & Promotion: Accompanied department head to visit corporate clients and provided improvement suggestions for different enterprises; took on responsibilities such as poster design, stage design and setup, and prize procurement during the anniversary marketing event, contributing to the event\'s success.',

        // Projects
        'projects-title': 'Projects & Competitions',
        'projects-course': 'Course Projects',
        'projects-competition': 'Business Competition',

        'proj1-title': 'Empirical Analysis of the Current Bubble in China\'s Stock Market',
        'proj1-type': 'Individual Project',
        'proj1-desc': 'Compared current market performance in China with the 2015 and 2021 bubbles, using Stata to conduct quantitative comparisons of core indicators such as the ratio of closing to opening trading volume, changes in the Shanghai Composite Index, margin trading balance ratio, scale of newly issued equity funds, CSI 300 ERP, and changes in representative stock prices. Drew time series trend charts to prove the existence of the current bubble and analyzed its position.',

        'proj2-title': 'Empirical Test of CAPM on China\'s Main Board Market (2019-2025)',
        'proj2-type': 'Individual Project',
        'proj2-desc': 'Employed the Fama-MacBeth method using Stata: divided the sample into two time periods — the first half for estimating individual stock Betas (OLS regression) and constructing portfolios, the second half for calculating average excess returns of portfolios and performing cross-sectional regression. Plotted scatter plots of portfolio weekly excess returns vs. Beta with the theoretical CAPM line, identified Alpha arbitrage opportunities, and tested CAPM applicability in China\'s main board market.',

        'proj3-title': 'Feasibility Report on Opening New Catering Shops on Campus',
        'proj3-type': 'Project Leader',
        'proj3-desc': 'Designed a survey questionnaire to investigate expected meal frequency and average transaction value of the target population; performed regression analysis on changes in student numbers over recent years to predict future demand growth; calculated core indicators such as NPV, WACC, and IRR using hypothetical data and analyzed their robustness; analyzed implementation feasibility from three risk perspectives: market risk, industry risk, and operational risk.',

        'comp1-title': 'CGMA Global Business Challenge',
        'comp1-role': 'Team Member',
        'comp1-desc': 'Calculated and processed financial report data of the target enterprise, compared it with data from similar enterprises, and summarized the operational characteristics of the target enterprise, providing underlying data support for other members\' discussions. Collaborated with other members to complete project design, responsible for proofreading and reviewing project PPTs and drafts, ensuring the credibility of project outcomes.',

        // Skills
        'skills-title': 'Skills & Certificates',
        'skill-lang': 'Languages',
        'skill-native': 'Native',
        'skill-fluent': 'Fluent',
        'skill-basic': 'Basic',
        'skill-tech': 'Professional Skills',
        'skill-stata': 'Econometric Analysis',
        'skill-ppt': 'Presentation Design',
        'skill-cert': 'Certificates',
        'cert-name': 'Fund Practitioner Qualification Certificate (AMAC)',

        // Footer
        'footer-rights': 'All rights reserved.',
        'footer-built': 'Built with ❤️ · Hosted on GitHub Pages'
    }
};
