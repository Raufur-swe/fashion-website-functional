import { createSelector } from "@reduxjs/toolkit"


const selectProducts = (state) => state.productsData.products
const selectPriceRange = (state) => state.productsData.priceRange

export const SelectfilterProducts = createSelector(
    [selectProducts, selectPriceRange],
    (products, priceRange) => {
            // 👉 initially (no filter)
    if (!priceRange) return products
        const [min, max] = priceRange
        return products.filter(
            (p) => p.price >= min && p.price <= max
        )
    }
)