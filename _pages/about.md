---
permalink: /
title: ""
description: "Gaoxuan Li (李高轩), PhD candidate at the University of Reading and Marie Skłodowska-Curie doctoral researcher in Embedded AI security and privacy."
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

# About Me

I am **Gaoxuan Li** (<span lang="zh-CN">李高轩</span>), a PhD candidate at the [University of Reading](https://www.reading.ac.uk/), supervised by [Assoc. Prof. Xiaomin Chen](https://www.reading.ac.uk/computer-science/staff/dr-xiaomin-chen). I am a **Marie Skłodowska-Curie doctoral researcher** in the [ANT Doctoral Network — Embedded AI Systems and Applications](https://cordis.europa.eu/project/id/101169439) ([grant no. 101169439](https://cordis.europa.eu/project/id/101169439)).

My research focuses on the **security and privacy of Embedded AI**, particularly privacy attacks on compressed neural networks deployed on microcontroller units (MCUs). I investigate vulnerabilities across the Embedded AI pipeline and lightweight privacy-preserving techniques for resource-constrained devices.

I completed my Master of Data Science at **Monash University Malaysia** in September 2025, where I worked with [Dr. Chern Hong Lim](https://www.monash.edu.my/it/staff/academic/dr-lim-chern-hong), and received the **Overall Best Graduate Award** at the November 2025 graduation. I previously obtained my bachelor's degree from Hebei University of Science and Technology.

<div class="current-visit"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> <span>Currently visiting the <strong>University of Alberta</strong>, Canada, hosted by <a href="https://apps.ualberta.ca/directory/person/zshu1">Prof. Zhan Shu</a> (a three-month visit from 20 November 2026).</span></div>

### Research Interests

- Security and privacy in Embedded AI and TinyML
- Privacy attacks on compressed neural networks
- Lightweight privacy-preserving machine learning for MCUs
- Model compression and privacy in resource-constrained systems

<h1 id="news">News &amp; Research Visits</h1>

<ul class="news-timeline">
{% for visit in site.data.visits %}
  <li>
    <span class="news-date">{{ visit.date }}</span>
    <div class="news-description">{{ visit.text }} <span class="funding-note">Supported by <a href="https://cordis.europa.eu/project/id/{{ visit.grant }}">{{ visit.funding }} · {{ visit.grant }}</a>.</span></div>
  </li>
{% endfor %}
</ul>

<details class="earlier-news">
<summary>Earlier news · 2024</summary>
<ul>
  <li><strong>November 2024:</strong> My first-author paper on graph neural network fusion for cryptocurrency transaction classification was accepted at ICIT 2024.</li>
  <li><strong>July 2024:</strong> My first-author paper FedBChain was accepted at IEEE SMC 2024.</li>
  <li><strong>June 2024:</strong> I joined the research stream at Monash University Malaysia, supervised by Dr. Chern Hong Lim, working on privacy in federated learning.</li>
</ul>
</details>

<h1 id="publications">Selected Publications &amp; Projects</h1>

{% include publications.html %}

<h2 id="projects">Earlier Project</h2>

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Thesis Project</div><img src='images/2_500x300.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

[Intelligent Navigation System Based on ResNet50-LSTM Combined Model](https://www.youtube.com/watch?v=VaXgr8zIOWs)

**Gaoxuan Li**, Su Jingfang

<div class="scrollable">
<ul>
  <li>System Composition:
    <ul>
      <li>The system consists of four parts: visually impaired user terminal, supervisor terminal, data cloud storage, and image cloud processing.</li>
    </ul>
  </li>
  <li>Visually Impaired User Terminal:
    <ul>
      <li>Uses Raspberry Pi 3B+ as the central processor, running a Linux system, equipped with modules for image collection, GPS positioning, ultrasonic distance measurement, voice broadcasting, and remote voice assistance.</li>
    </ul>
  </li>
  <li>Supervisor Terminal:
    <ul>
      <li>A WeChat mini-program displaying data including images and corresponding text descriptions, along with distance data of obstacles, also offering remote voice assistance.</li>
    </ul>
  </li>
  <li>Data Cloud Storage:
    <ul>
      <li>Uses China Mobile OneNET platform for storing and forwarding system data.</li>
    </ul>
  </li>
  <li>Image Cloud Processing:
    <ul>
      <li>Utilizes Flask framework-based web server to generate text descriptions via neural network models, which are then sent back to the user terminal.</li>
    </ul>
  </li>
</ul>
</div>
</div>
</div>

<h1 id="education">Education</h1>

- **PhD in Computer Science**, University of Reading, United Kingdom · October 2025–present. Supervisor: Assoc. Prof. Xiaomin Chen. Marie Skłodowska-Curie doctoral researcher, ANT.
- **Master of Data Science**, Monash University Malaysia, Bandar Sunway, Malaysia · February 2024–September 2025.
- **Bachelor of Network Engineering**, Hebei University of Science and Technology, Shijiazhuang, China · September 2016–June 2020.

<h1 id="awards">Honors &amp; Awards</h1>

- **[Overall Best Graduate Award](images/gallery/monash-best-graduate-award.jpg)**, Master of Data Science, Monash University Malaysia · November 2025 graduation.
- Student Travel Grant, IEEE SMC Conference · 2024.
- Outstanding Undergraduate Thesis · 2020.
- Four provincial awards and seven university awards · 2016–2020.
- Outstanding Team Leader (twice) · 2016–2020.

<h1 id="experience">Work Experience</h1>

<ul>
  <li><i>2022.07 - 2022.12</i>, <a href="https://en.wikipedia.org/wiki/Meituan">Youxuan Department, Meituan (Fortune Top 500)</a>, Test Development Engineer (Full-time), Beijing, China.
    <div style="margin-left: 20px;">
      <ul>
        <li>Responsible for testing and maintaining the vegetable market module.</li>
        <li>Developed and implemented automated testing frameworks to ensure the quality and functionality of the vegetable market module.</li>
        <li>Conducted regular performance evaluations and troubleshooting to identify and resolve issues promptly.</li>
        <li>Collaborated with cross-functional teams to enhance system efficiency and user experience.</li>
        <li>Provided documentation and training to team members on automation tools and processes.</li>
      </ul>
    </div>
  </li>
</ul>
<ul>
  <li><i>2021.06 - 2021.09</i>, <a href="https://en.wikipedia.org/wiki/Meituan">Youxuan Department, Meituan (Fortune Top 500)</a>, Test Development Engineer (Part-time), Beijing, China.
    <div style="margin-left: 20px;">
      <ul>
        <li>Managed testing and maintenance of the logistics module for Meituan Youxuan.</li>
        <li>Developed and maintained automated test cases for the logistics module.</li>
        <li>Participated in the research and development of algorithms for automatic generation of system-level test cases.</li>
        <li>Conducted performance evaluations and debugging to ensure optimal system operation.</li>
        <li>Collaborated with various teams to improve automation processes and system efficiency.</li>
        <li>Received an internship performance rating of A (S/A/B/C).</li>
      </ul>
    </div>
  </li>
</ul>

<h1 id="photo-journal">Photo Journal</h1>

A few moments from research visits, conferences, and the places in between. Select a photograph to see it in full.

{% include photo-journal.html %}

<footer class="profile-footer">
  <span>Last updated: 26 November 2026</span>
  <span><a href="https://ant-dn.eu/">ANT Doctoral Network</a> · <a href="https://cordis.europa.eu/project/id/101169439">ANT funding</a> · <a href="https://cordis.europa.eu/project/id/101182819">COVER funding</a></span>
</footer>
