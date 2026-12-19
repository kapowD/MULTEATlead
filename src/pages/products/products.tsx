import { PageMeta } from "@shared/ui/PageMeta/PageMeta"
import React, { useMemo, useState } from "react"

import { products } from "../../catalog/products"
import { ProductFilter } from "../../components/ProductFilter/ProductFilter"
import { ProductGrid } from "../../components/ProductGrid/ProductGrid"
import styles from "./products.module.scss"

const Products: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>("all")
    const [searchTerm, setSearchTerm] = useState("")

    const filteredProducts = useMemo(() => {
        const normalizedTerm = searchTerm.trim().toLocaleLowerCase("ru-RU")

        return products.filter((product) => {
            const matchesCategory =
                selectedCategory === "all" || product.category === selectedCategory
            if (!matchesCategory) return false
            if (!normalizedTerm) return true

            const searchableText = [
                product.name,
                product.description,
                product.fullDescription,
                ...Object.entries(product.specifications ?? {}).flat(),
            ]
                .join(" ")
                .toLocaleLowerCase("ru-RU")

            return searchableText.includes(normalizedTerm)
        })
    }, [selectedCategory, searchTerm])

    return (
        <div className={styles.page}>
            <PageMeta
                title="MULTEAT — Каталог продукции"
                description="Каталог отопителей MULTEAT, вентиляторов, топливных баков, запчастей и дымоходов."
            />

            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Каталог</h1>
                    <p className={styles.subtitle}>Отопители, вентиляторы и комплектующие MULTEAT</p>
                </div>

                <ProductFilter
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                />


                <div className={styles.results}>
                    <h2 className={styles.resultCount}>
                        Найдено товаров: {filteredProducts.length}
                    </h2>
                    <ProductGrid products={filteredProducts} />
                </div>
            </div>
        </div>
    )
}

export default Products
