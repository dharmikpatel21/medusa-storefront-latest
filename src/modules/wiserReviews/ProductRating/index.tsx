"use client"

const ProductRating = ({ product_id }: { product_id: string }) => {
  if (!product_id) {
    return null
  }

  return (
    <>
      <div
        data-pid={product_id}
        data-id="696a097cc442123a2c15eee7" //dharmik account
        data-type="star_rating"
        className="wiser_review wsr_star_rating"
        data-platform="ecomm_star_rating"
        suppressHydrationWarning
      />
    </>
  )
}

export default ProductRating
