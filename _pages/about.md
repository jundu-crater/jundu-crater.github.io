---
layout: about
title: Home
permalink: /
subtitle: Associate Professor (Project Professor), <a href='https://english.nssc.ac.cn/'>National Space Science Center</a>, Chinese Academy of Sciences

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false # crops the image to make it circular
  more_info: >
    <p>Associate Professor (Project Professor)<br>Chinese Academy of Sciences<br>Beijing, China</p>

selected_papers: true # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: false # adds a vertical scroll bar if there are more than 3 news items
  limit: 3 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true
  limit: 3
---

I am an Associate Professor (Project Professor) at the [National Space Science Center (NSSC)](https://english.nssc.ac.cn/), Chinese Academy of Sciences. My research explores how **impact cratering, volcanism, and space weathering** shape the surfaces of the Moon, Mercury, and other planetary bodies. By combining numerical modeling, remote-sensing observations, and laboratory measurements of returned lunar samples, I aim to reconstruct the geological evolution of the solar system.

My work has been published in *Journal of Geophysical Research: Planets*, *Geophysical Research Letters*, *Nature Communications*, *PNAS*, and *Nature Astronomy*, with first-authored results on the Chang'E-5 and Chang'E-6 missions appearing in *The Planetary Science Journal* and *The Astronomical Journal*. I have been recognized with the Peking University President's Scholarship and support from the NASA Lunar Data Analysis Program, and my research has been featured by Xinhua News Agency and the Chinese Academy of Sciences.

I received my Ph.D. in Photogrammetry and Remote Sensing from Peking University and a dual Ph.D. in Earth, Space, and Universe Sciences from Université Côte d'Azur. Before joining NSSC in 2020, I was a postdoctoral researcher at Purdue University. I serve as a reviewer for *Journal of Geophysical Research: Planets* and am a member of the American Astronomical Society.

For research collaborations or speaking invitations, please [email me](mailto:dujun@nssc.ac.cn).

<h2 class="grants-heading">
  <a href="{{ '/grants/' | relative_url }}" style="color: inherit">Grants</a>
  <a class="section-more" href="{{ '/grants/' | relative_url }}">More</a>
</h2>

{% include grants.liquid limit=5 %}

<style>
  .post-header .post-title::after {
    content: "（都骏）";
    font-size: 0.75em;
    font-weight: 400;
  }

  .news-heading,
  .grants-heading,
  .publications-heading {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
  }

  .news-heading .section-more,
  .grants-heading .section-more,
  .publications-heading .section-more {
    font-size: 0.45em;
    font-weight: 400;
    text-transform: none;
    white-space: nowrap;
  }

  .post h2 {
    text-transform: capitalize;
  }

  .post h2.grants-heading {
    text-transform: none;
  }

  @media (max-width: 575.98px) {
    .profile {
      float: none !important;
      width: 100%;
      margin: 0 0 1rem 0;
    }
    .profile figure {
      margin-bottom: 0.75rem;
      text-align: center;
    }
    .profile img {
      display: block;
      width: 52vw;
      max-width: 240px;
      margin: 0 auto;
    }
    .profile .more-info {
      text-align: center;
    }
    .profile .more-info p {
      display: block;
    }
  }
</style>
