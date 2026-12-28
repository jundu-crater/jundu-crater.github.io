---
layout: page
title: Photo
permalink: /photo/
description: Moments from conferences, travels, and everyday life.
nav: true
nav_order: 5
images:
  lightbox2: true
---

<div class="photo-gallery">
  <div class="photo-row">
    <figure class="photo-card">
      <a href="{{ '/assets/img/photos/met_2022-08-06.jpg' | relative_url }}" data-lightbox="photos" data-title="August 6, 2022, 17:19 — The Metropolitan Museum of Art, New York, USA">
        <img src="{{ '/assets/img/photos/met_2022-08-06.jpg' | relative_url }}" alt="New York City skyline above Central Park, seen from the Metropolitan Museum of Art" width="2000" height="1500" loading="eager">
      </a>
      <figcaption class="photo-caption">
        <time class="photo-date" datetime="2022-08-06T17:19:15-04:00">August 6, 2022, 17:19</time>
        <span class="photo-location">The Metropolitan Museum of Art, New York, USA</span>
      </figcaption>
    </figure>
  </div>

  <div class="photo-row two">
    <figure class="photo-card">
      <a href="{{ '/assets/img/photos/woodlands_2023-03-14.jpg' | relative_url }}" data-lightbox="photos" data-title="March 14, 2023, 09:08 — The Woodlands Waterway Marriott Hotel &amp; Convention Center, The Woodlands, Texas, USA">
        <img src="{{ '/assets/img/photos/woodlands_2023-03-14.jpg' | relative_url }}" alt="Audience at a conference talk in a lecture hall" width="2000" height="1274" loading="lazy">
      </a>
      <figcaption class="photo-caption">
        <time class="photo-date" datetime="2023-03-14T09:08:01-05:00">March 14, 2023, 09:08</time>
        <span class="photo-location">The Woodlands Waterway Marriott Hotel &amp; Convention Center, The Woodlands, Texas, USA</span>
      </figcaption>
    </figure>

    <figure class="photo-card">
      <a href="{{ '/assets/img/photos/west_lafayette_2023-05-27.jpg' | relative_url }}" data-lightbox="photos" data-title="May 27, 2023, 21:15 — West Lafayette, Indiana, USA">
        <img src="{{ '/assets/img/photos/west_lafayette_2023-05-27.jpg' | relative_url }}" alt="Sunset over a pond and path in West Lafayette, Indiana" width="2000" height="1500" loading="lazy">
      </a>
      <figcaption class="photo-caption">
        <time class="photo-date" datetime="2023-05-27T21:15:18-04:00">May 27, 2023, 21:15</time>
        <span class="photo-location">West Lafayette, Indiana, USA</span>
      </figcaption>
    </figure>
  </div>

  <div class="photo-row">
    <figure class="photo-card">
      <a href="{{ '/assets/img/photos/mauna_kea_2024-08-01.jpg' | relative_url }}" data-lightbox="photos" data-title="August 1, 2024, 15:48 — Mauna Kea, Hawaii, USA">
        <img src="{{ '/assets/img/photos/mauna_kea_2024-08-01.jpg' | relative_url }}" alt="Panoramic view of the Mauna Kea observatories and summit access road" width="2600" height="610" loading="lazy">
      </a>
      <figcaption class="photo-caption">
        <time class="photo-date" datetime="2024-08-01T15:48:57-10:00">August 1, 2024, 15:48</time>
        <span class="photo-location">Mauna Kea, Hawaii, USA</span>
      </figcaption>
    </figure>
  </div>

  <div class="photo-row portrait">
    <figure class="photo-card">
      <a href="{{ '/assets/img/photos/purdue_portrait_2024-05-22.jpg' | relative_url }}" data-lightbox="photos" data-title="May 22, 2024, 11:26 — Engineering Fountain, Purdue University, West Lafayette, Indiana, USA">
        <img src="{{ '/assets/img/photos/purdue_portrait_2024-05-22.jpg' | relative_url }}" alt="Portrait on the Purdue University campus" width="1200" height="1600" loading="lazy">
      </a>
      <figcaption class="photo-caption">
        <time class="photo-date" datetime="2024-05-22T11:26:25-04:00">May 22, 2024, 11:26</time>
        <span class="photo-location">Engineering Fountain, Purdue University, West Lafayette, Indiana, USA</span>
      </figcaption>
    </figure>
  </div>
</div>

<p class="photo-note">All times are local to the location where each photo was taken.</p>

<style>
  .photo-gallery {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .photo-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
    align-items: start;
  }

  .photo-row.two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .photo-row.portrait {
    grid-template-columns: minmax(0, 380px);
    justify-content: center;
  }

  .photo-card {
    margin: 0;
  }

  .photo-card a {
    display: block;
  }

  .photo-card img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 8px;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .photo-card a:hover img {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
  }

  .photo-caption {
    margin-top: 0.65rem;
    font-size: 0.9rem;
    line-height: 1.45;
  }

  .photo-date {
    display: block;
    font-weight: 500;
  }

  .photo-location {
    display: block;
    opacity: 0.72;
  }

  .photo-note {
    margin-top: 1.5rem;
    font-size: 0.82rem;
    opacity: 0.65;
    text-align: center;
  }

  @media (max-width: 700px) {
    .photo-row.two {
      grid-template-columns: minmax(0, 1fr);
    }

    .photo-row.portrait {
      grid-template-columns: minmax(0, 320px);
    }
  }
</style>
