export default function MicroSeo() {
    return (
        <>
            <h4 className="lang__h4">
                Микроразметка (Schema.org) — структурированные данные
            </h4>

            <pre className="lang__body">
                {`<!-- JSON-LD — рекомендуемый формат -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "PlantExplorer — определение растений по фото",
  "author": {
    "@type": "Person",
    "name": "Александр"
  },
  "datePublished": "2024-06-01",
  "image": "https://example.com/og-preview.png",
  "publisher": {
    "@type": "Organization",
    "name": "PlantExplorer",
    "logo": {
      "@type": "ImageObject",
      "url": "https://example.com/logo.png"
    }
  }
}
</script>`}
            </pre>

            <div className="lang__body">
                <p>
                    <strong>Микроразметка</strong> — это способ сообщить
                    поисковым системам структуру и смысл контента на странице.
                    Google, Яндекс и другие используют её для:
                </p>

                <ul className="lang__ul">
                    <li className="lang__li">Отображения Rich Snippets</li>
                    <li className="lang__li">
                        Карточек с рейтингами, отзывами, событиями
                    </li>
                    <li className="lang__li">Локальных бизнес-карт</li>
                    <li className="lang__li">FAQ и How-to сниппетов</li>
                </ul>
            </div>

            <h4 className="lang__h4">Популярные типы микроразметки</h4>

            <table>
                <thead>
                    <tr>
                        <th>Тип</th>
                        <th>Описание</th>
                        <th>Пример</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th>Article</th>
                        <td>Статьи, блоги</td>
                        <td>Новостная статья, блог-пост</td>
                    </tr>
                    <tr>
                        <th>Product</th>
                        <td>Товар</td>
                        <td>Интернет-магазин, цена, рейтинг</td>
                    </tr>
                    <tr>
                        <th>Event</th>
                        <td>События</td>
                        <td>Концерт, выставка, онлайн-вебинар</td>
                    </tr>
                    <tr>
                        <th>FAQPage</th>
                        <td>Вопрос-ответ</td>
                        <td>Раздел с часто задаваемыми вопросами</td>
                    </tr>
                    <tr>
                        <th>HowTo</th>
                        <td>Пошаговые инструкции</td>
                        <td>Как посадить растение</td>
                    </tr>
                    <tr>
                        <th>Organization / LocalBusiness</th>
                        <td>Компания или локальный бизнес</td>
                        <td>Контакты, адрес, часы работы</td>
                    </tr>
                    <tr>
                        <th>Recipe</th>
                        <td>Рецепты</td>
                        <td>Ингредиенты, время готовки, рейтинг</td>
                    </tr>
                </tbody>
            </table>

            <h4 className="lang__h4">Пример микроразметки товара</h4>

            <pre className="lang__body">
                {`<script type="application/ld+json">
{
  "@context": "https://schema.org/",
  "@type": "Product",
  "name": "Садовые перчатки",
  "image": "https://example.com/gloves.jpg",
  "description": "Прочные перчатки для работы в саду",
  "sku": "12345",
  "brand": {
    "@type": "Brand",
    "name": "GardenPro"
  },
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/gloves",
    "priceCurrency": "RUB",
    "price": "499",
    "availability": "https://schema.org/InStock"
  }
}
</script>`}
            </pre>

            <h4 className="lang__h4">Советы по микроразметке</h4>

            <div className="lang__body">
                <ul className="lang__ul">
                    <li className="lang__li">
                        Используй <strong>JSON-LD</strong> — Google рекомендует
                    </li>
                    <li className="lang__li">
                        Не дублируй контент — данные должны совпадать с видимым
                        текстом
                    </li>
                    <li className="lang__li">
                        Проверяй через{' '}
                        <a
                            href="https://search.google.com/test/rich-results"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Rich Results Test
                        </a>
                    </li>
                    <li className="lang__li">
                        Можно комбинировать несколько типов (например, Article +
                        FAQ)
                    </li>
                    <li className="lang__li">
                        Следи за актуальной схемой на{' '}
                        <a
                            href="https://schema.org"
                            target="_blank"
                            rel="noreferrer"
                        >
                            schema.org
                        </a>
                    </li>
                </ul>
            </div>
        </>
    );
}
