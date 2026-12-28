---
layout: page
title: Group
permalink: /group/
description: Students in the group at the National Space Science Center, Chinese Academy of Sciences.
nav: true
nav_order: 4
---

<div class="group-list">
  <article class="group-member">
    <div class="group-photo">
      <img src="{{ '/assets/img/group/jinxiang_tian.jpg' | relative_url }}" alt="Portrait of Jinxiang Tian" loading="eager">
    </div>
    <div class="group-info">
      <h3>Jinxiang Tian <span class="group-cn">田锦翔</span></h3>
      <p class="group-role">M.S. student (2027–)</p>
      <ul>
        <li><strong>2023–2027:</strong> B.Sc., School of Earth and Space Sciences, Peking University</li>
        <li><strong>2027–:</strong> M.S., National Space Science Center, Chinese Academy of Sciences</li>
      </ul>
    </div>
  </article>

  <article class="group-member">
    <div class="group-photo">
      <img src="{{ '/assets/img/group/yumeng_zheng.jpg' | relative_url }}" alt="Portrait of Yumeng Zheng" loading="lazy">
    </div>
    <div class="group-info">
      <h3>Yumeng Zheng <span class="group-cn">郑雨萌</span></h3>
      <p class="group-role">Ph.D. student (2027–)</p>
      <ul>
        <li><strong>2023–2027:</strong> B.Sc., Taishan College, Shandong University</li>
        <li><strong>2027–:</strong> Ph.D., National Space Science Center, Chinese Academy of Sciences</li>
      </ul>
      <p class="group-note">Jointly supervised; advisor: Prof. Yang Liu.</p>
    </div>
  </article>
</div>

<style>
  .group-list {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .group-member {
    display: grid;
    grid-template-columns: 180px minmax(0, 1fr);
    gap: 1.4rem;
    align-items: start;
    padding: 1.2rem;
    border: 1px solid var(--global-divider-color);
    border-radius: 10px;
    background: var(--global-card-bg-color);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  }

  .group-photo img {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 4;
    object-fit: cover;
    object-position: center 20%;
    border-radius: 8px;
  }

  .group-info h3 {
    margin: 0 0 0.25rem;
    font-size: 1.35rem;
    font-weight: 500;
  }

  .group-cn {
    margin-left: 0.35rem;
    font-size: 0.85em;
    font-weight: 400;
    opacity: 0.65;
  }

  .group-role {
    margin: 0 0 0.75rem;
    color: var(--global-theme-color);
    font-weight: 500;
  }

  .group-info ul {
    margin: 0;
    padding-left: 1.1rem;
  }

  .group-info li {
    margin: 0.2rem 0;
  }

  .group-note {
    margin: 0.75rem 0 0;
    font-style: italic;
  }

  @media (max-width: 620px) {
    .group-member {
      grid-template-columns: 1fr;
    }

    .group-photo {
      max-width: 180px;
      margin: 0 auto;
    }

    .group-info h3,
    .group-role {
      text-align: center;
    }
  }
</style>
