---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

# About Me

I am a fourth-year undergraduate studying Software Engineering at [**Sichuan University (SCU)**](http://www.scu.edu.cn/). My research interests span **Reinforcement Learning**, **Test-Time Learning**, and **Optimization**. I want to understand how models can learn efficiently from feedback during deployment and adapt reliably as conditions change.

Previously, I worked with [**Prof. Tao He**](https://ithet1007.github.io/) on robust medical image segmentation, focusing on **Ordinary Differential Equations (ODEs)** and **Test-Time Adaptation (TTA)**. I also worked as a remote research intern with [**Prof. Yuzhang Shang**](https://42shawn.github.io/) at the [**University of Central Florida (UCF)**](https://www.ucf.edu/), where I focused on improving the reasoning and generation capabilities of **Vision-Language-Action (VLA)** models.

**I am seeking Fall 2027 Ph.D. opportunities in machine learning.**


**Email**: xutianqi@stu.scu.edu.cn / tianqixu692@gmail.com


# 🔥 News
- Dec. 2026: Our paper **P-DORM** was accepted at **ICLR 2027**.
- Dec. 2026: Our paper **SaCTTA** was accepted for publication in **Neurocomputing**.
- Jan. 20–27, 2026: Attended **AAAI 2026** in Singapore on behalf of our team to deliver a poster presentation for **CNM-UNet**.
- Nov. 2025: Our work **CNM-UNet** is accepted at **AAAI 2026**. 

<details class="collapsible-section" id="-publications" open>
<summary><h1>📝 Publications</h1></summary>

<div class="publications-filter" role="group" aria-label="Filter publications" hidden>
  <button type="button" data-publication-filter="all" aria-pressed="true">All</button>
  <button type="button" data-publication-filter="conference" aria-pressed="false">Conferences</button>
  <button type="button" data-publication-filter="journal" aria-pressed="false">Journals</button>
</div>

<div class="paper-box" data-publication-type="conference">
  <div class="paper-box-image">
    <div>
      <div class="badge">ICLR 2027</div>
      <img src="{{ '/images/P-DORM_image.png' | relative_url }}" alt="P-DORM algorithm for selectively resetting optimizer states" width="1171" height="613" loading="lazy">
    </div>
  </div>
  <div class="paper-box-text">
    <h3>P-DORM: Parameter-Wise Dynamic Optimizer-State Reset for Test-Time Adaptation</h3>
    <p><strong>Tianqi Xu</strong>, Junjie Hu, Jixiang Guo, Haixian Zhang, Zhang Yi, Tao He<br>
    <em>International Conference on Learning Representations (<strong>ICLR</strong>), 2027</em></p>
    <div class="publication-resources" role="group" aria-label="P-DORM resources">
      <span role="link" aria-disabled="true">Paper</span>
      <span class="publication-sep" aria-hidden="true">|</span>
      <a href="https://tianqi04.github.io/P-DORM-page/">Project</a>
      <span class="publication-sep" aria-hidden="true">|</span>
      <a href="https://github.com/Tianqi04/P-DORM">Code</a>
      <span class="publication-sep" aria-hidden="true">|</span>
      <span role="link" aria-disabled="true">Poster</span>
    </div>
    <ul>
      <li>Selectively resets optimizer states when historical update directions conflict with current gradients.</li>
      <li>Uses a parameter-aware reset criterion that accounts for differences in gradient alignment across parameters.</li>
    </ul>
  </div>
</div>

<div class="paper-box" data-publication-type="journal">
  <div class="paper-box-image">
    <div>
      <div class="badge">Neurocomputing</div>
      <img src="{{ '/images/SaCTTA_image.png' | relative_url }}" alt="SaCTTA framework showing cross-layer attention, teacher–student adaptation, and adaptive learning rates" width="1452" height="800" loading="lazy">
    </div>
  </div>
  <div class="paper-box-text">
    <h3><a href="https://www.sciencedirect.com/science/article/abs/pii/S0925231226034855">SaCTTA: Selective Attention Continual Test-Time Adaptation for Medical Image Segmentation</a></h3>
    <p><strong>Tianqi Xu</strong>, Jun Wu, Junjie Hu, Jixiang Guo, Wei Liu, Lei Zhang, Zhang Yi, Tao He<br>
    <em><strong>Neurocomputing</strong></em></p>
    <div class="publication-resources" role="group" aria-label="SaCTTA resources">
      <a href="https://www.sciencedirect.com/science/article/abs/pii/S0925231226034855">Paper</a>
      <span class="publication-sep" aria-hidden="true">|</span>
      <a href="https://github.com/Tianqi04/SaCTTA">Code</a>
    </div>
    <ul>
      <li>Uses cross-layer attention to select and fuse informative features during continual test-time adaptation.</li>
      <li>Adapts learning rates based on parameter sensitivity and divergence from source attention patterns to regulate updates.</li>
    </ul>
  </div>
</div>

<div class='paper-box' data-publication-type="conference">
  <div class='paper-box-image'>
    <div>
      <div class="badge">AAAI 2026</div>
      <img src='images/CNM-UNet_image.png' alt="CNM-UNet" width="100%">
    </div>
  </div>
  <div class="paper-box-text">
    <h3><a href="https://ojs.aaai.org/index.php/AAAI/article/view/38122">CNM-UNet: Continuous Ordinary Differential Equations for Medical Image Segmentation</a></h3>
    <p><strong>Tianqi Xu</strong>, Yashi Zhu, Quansong He, Yue Cao, Kaishen Wang, Zhang Yi, Tao He<br>
    <em>Proceedings of the AAAI Conference on Artificial Intelligence (<strong>AAAI</strong>), 2026</em></p>

    <p><a href="/_pages/files/CNM-UNet_paper.pdf"><strong>Paper</strong></a> |
    <a href="https://github.com/Tianqi04/CNM-UNet"><strong>Code</strong></a> |
    <a href="/_pages/files/CNM-UNet_poster.png"><strong>Poster</strong></a></p>

    <ul>
      <li>Proposed CNM-UNet, which replaces vanilla hierarchical decoders with a single Continuous Neural Memory ODEs Block to reduce computational overhead.</li>
      <li>Leveraged Neural Memory ODEs (nmODEs) for continuous-time feature extraction, achieving precise data distribution modeling.</li>
      <li>Designed a Dual Self-updating (DUSE) strategy based on Test-time Adaptation (TTA) principles to enhance cross-domain generalization.</li>
    </ul>
  </div>
</div>
</details>

<script src="{{ '/assets/js/publications-filter.js' | relative_url }}" defer></script>

# 💼 Research Experience

<div class='research-item'>
  <div class='research-info'>
    <h3>University of Central Florida (UCF) – Research Intern <span class='period'>Mar. 2026 – Oct. 2026</span></h3>
    <p><b>Advisor</b>: <a href="https://42shawn.github.io/"><b>Prof. Yuzhang Shang</b></a></p>
    <p class='location'>Remote / Orlando, FL, USA</p>
  </div>
</div>

<div class='research-item'>
  <div class='research-info'>
    <h3>Sichuan University (SCU) – Research Intern <span class='period'>Sep. 2024 – Sep. 2026</span></h3>
    <p><b>Advisor</b>: <a href="https://ithet1007.github.io/"><b>Prof. Tao He</b></a></p>
    <p class='location'>Onsite / Chengdu, China</p>
  </div>
</div>

# 🎖 Honors and Awards
- *2026* **Outstanding Graduate**, Sichuan University.
- *2026* **Rising Star in Research Award**, College of Software Engineering, Sichuan University.
- *2023--2026* **Outstanding Student Award** (Three Consecutive Years), Sichuan University.
- *2023--2024* **Academic Excellence Scholarship** (Top 6%), Sichuan University.
- *2024--2025* **Academic Excellence Scholarship** (Top 15%), Sichuan University.

# 🖋 Academic Service
- Reviewer of **ICLR 2027**.

{% if site.flagcounter_id %}
<details class="collapsible-section" id="-visitors" open>
<summary><h1>🌍 Visitors</h1></summary>

<div class="visitor-map">
  <a href="https://info.flagcounter.com/{{ site.flagcounter_id }}">
    <img src="https://s05.flagcounter.com/map/{{ site.flagcounter_id }}/size_l/txt_000000/border_CCCCCC/pageviews_0/viewers_0/flags_0/" alt="Flag Counter" border="0">
  </a>
</div>
</details>
{% endif %}

---
> Thanks to [RayeRen](https://github.com/RayeRen/acad-homepage.github.io) for the template.