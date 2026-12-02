# Aurelle Jewellery — E-Commerce Backend Notes

1. **Authorization**: Never trust client-supplied prices, discounts, or authorization claims. Verify user sessions and recalculate jewellery item pricing server-side before creating orders.
2. **Catalog & Collections**: Serves curated fine jewellery items across Rings, Necklaces, Earrings, Bracelets, and Bridal categories (`/api/v1/jewellery`).
3. **Orders & Bespoke Consultations**: Handles insured jewellery order reservations and private atelier consultation bookings (`/api/v1/orders`).
4. **Database**: Uses PostgreSQL with Prisma ORM and Better Auth for customer authentication.
