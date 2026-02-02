"use client"

const ProductReviews = ({ product_id }: { product_id: string }) => {
  if (!product_id) {
    return null
  }
  return (
    <section>
      <div
        data-pid={product_id}
        data-id="696a097ac442123a2c15eeb4" //dharmik account
        data-rich-snippet="true"
        data-type="main"
        className="wiser_review wsr_main"
        data-platform="ecomm_main"
        suppressHydrationWarning
      />
    </section>
  )
}

export default ProductReviews
