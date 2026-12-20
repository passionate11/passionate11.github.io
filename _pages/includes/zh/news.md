<section class="home-section" aria-labelledby="news">
  <h2 id="news" class="section-title" tabindex="-1">动态</h2>
  {% assign latest_news = site.data.news | slice: 0, 4 %}
  {% assign older_news = site.data.news | slice: 4, site.data.news.size %}
  {% include news-list.html rows=latest_news highlight_first=true %}
  {% if older_news.size > 0 %}
  <details class="older-news">
    <summary>
      <span class="older-news__closed">更早动态（{{ older_news.size }}）</span>
      <span class="older-news__opened">收起更早动态</span>
    </summary>
    {% include news-list.html rows=older_news %}
  </details>
  {% endif %}
</section>
