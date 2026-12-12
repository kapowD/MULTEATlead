import { ArrowDown, ArrowRight, ArrowUp, Check, ExternalLink, MessageCircleQuestion } from "lucide-react"
import { Link } from "react-router-dom"

import filterImage from "../../assets/how-to-buy/filter.png"
import cardImage from "../../assets/how-to-buy/card.png"
import addImage from "../../assets/how-to-buy/add.png"
import checkoutImage from "../../assets/how-to-buy/checkout.png"
import orderImage from "../../assets/how-to-buy/order-details.png"
import orderSubmitImage from "../../assets/how-to-buy/order-submit.png"
import contactFieldsImage from "../../assets/how-to-buy/contact-fields.png"
import { PageMeta } from "@shared/ui/PageMeta/PageMeta"
import styles from "./how-to-buy.module.scss"

const steps = [
    { number: "01", label: "КАТАЛОГ", title: "Найдите нужный товар", text: <>Нажмите <b>«Продукция»</b> в меню сайта. На телефоне сначала откройте <b>«Меню»</b>. Выберите категорию или введите название модели в поиск. Нажмите на товар, чтобы узнать о нём подробнее.</>, image: filterImage, alt: "Поиск и категории в каталоге", imageClass: "filter", hint: "Выберите категорию или воспользуйтесь поиском", link: "/products", action: "Открыть каталог" },
    { number: "02", label: "ТОВАР", title: "Добавьте товар в корзину", text: <>На странице товара выберите количество и нажмите <b>«Добавить в корзину»</b>. У некоторых товаров сначала нужно выбрать вариант. Добавить товар можно и прямо из каталога.</>, image: addImage, alt: "Кнопка «Добавить в корзину» на странице товара", imageClass: "add", hint: "Нажмите эту кнопку", secondImage: cardImage, secondAlt: "Карточка товара в каталоге с кнопкой добавления в корзину" },
    { number: "03", label: "КОРЗИНА", title: "Проверьте ваш заказ", text: <>Нажмите <b>«Перейти в корзину»</b> после добавления товара или откройте «Корзину» в меню. Проверьте товары и количество, затем нажмите <b>«Оформить заказ»</b>.</>, image: checkoutImage, alt: "Блок «Итого» в корзине с кнопкой оформления заказа", imageClass: "checkout", hint: "Всё верно? Нажмите здесь", link: "/cart", action: "Открыть корзину" },
    { number: "04", label: "ЗАЯВКА", title: "Заполните и отправьте заявку", text: <>Укажите имя, телефон и электронную почту. В поле <b>«Информация для заказа»</b> напишите адрес доставки, желаемую транспортную компанию и другие пожелания. Заполните обязательные поля, пройдите проверку безопасности и нажмите <b>«Отправить заявку»</b>.</>, image: orderImage, alt: "Поле «Информация для заказа» в форме заявки", imageClass: "order", hint: "Заполните поля и отправьте заявку" },
]

export default function HowToBuy() {
    return (
        <main className={styles.wrapper}>
            <PageMeta title="MULTEAT — Как купить" description="Пошаговая инструкция по заказу продукции MULTEAT." />
            <div className={styles.container}>
                <header className={styles.header}>
                    <div className={styles.intro}>
                        <h1>Как оформить заказ</h1>
                        <p>Выберите товар и отправьте заявку через сайт.</p>
                    </div>
                    <Link className={styles.heroButton} to="/products">Перейти в каталог <ArrowRight size={19} aria-hidden="true" /></Link>
                </header>
                <ol className={styles.steps}>
                    {steps.map((step, index) => (
                        <li className={styles.step} key={step.number}>
                            <div className={styles.stepNumber}>{step.number}</div>
                            <div className={styles.card}>
                                <div className={styles.copy}>
                                    <span className={styles.label}>ШАГ {step.number} / {step.label}</span>
                                    <h2>{step.title}</h2><p>{step.text}</p>
                                    {step.link && <Link className={styles.link} to={step.link}>{step.action} <ArrowRight size={18} aria-hidden="true" /></Link>}
                                </div>
                                <figure className={styles.visual}>
                                    <div className={`${styles.imageArea} ${step.imageClass === "order" ? styles.orderImages : ""}`}>
                                        {step.imageClass === "order" && <div className={`${styles.shot} ${styles.contacts}`}><img src={contactFieldsImage} alt="Поля контактного лица и телефона в заявке" loading="lazy" /></div>}
                                        <div className={`${styles.shot} ${styles[step.imageClass]}`}>
                                            <img src={step.image} alt={step.alt} loading="lazy" />
                                            <span className={styles.highlight} aria-hidden="true" />
                                        </div>
                                        {step.imageClass === "order" && <div className={`${styles.shot} ${styles.orderEnd}`}><img src={orderSubmitImage} alt="Кнопка «Отправить заявку»" loading="lazy" /><span className={styles.highlight} aria-hidden="true" /></div>}{step.secondImage && <div className={styles.alternative}><span>ИЛИ В КАТАЛОГЕ</span><div className={`${styles.shot} ${styles.catalogCard}`}><img src={step.secondImage} alt={step.secondAlt} loading="lazy" /><span className={styles.highlight} aria-hidden="true" /></div></div>}
                                    </div>
                                    <figcaption><span><ArrowUp size={17} aria-hidden="true" /> {step.hint}</span><a href={step.image} target="_blank" rel="noopener noreferrer" aria-label={`Увеличить снимок: ${step.alt}`}>Увеличить снимок <ExternalLink size={14} aria-hidden="true" /></a></figcaption>
                                </figure>
                            </div>
                            {index < steps.length - 1 && <ArrowDown className={styles.connector} size={20} aria-hidden="true" />}
                        </li>
                    ))}
                </ol>
                <section className={styles.delivery}>
                    <span className={styles.deliveryIcon}><Check size={24} aria-hidden="true" /></span>
                    <div><h2>Что будет после отправки?</h2><p>Мы свяжемся с вами, чтобы уточнить наличие, стоимость, оплату и доставку. Варианты транспортной компании и сроки согласуем вместе.</p></div>
                </section>
            </div>
            <section className={styles.bottomBanner}>
                <MessageCircleQuestion size={32} aria-hidden="true" />
                <h2>Остались вопросы?</h2><p>Поможем с выбором товара и оформлением заказа.</p>
                <Link className={styles.button} to="/ask">Задать вопрос <ArrowRight size={20} aria-hidden="true" /></Link>
            </section>
        </main>
    )
}
