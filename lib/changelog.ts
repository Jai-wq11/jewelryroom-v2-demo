export type Decision = "keep" | "remove" | "change" | "add" | "skip";

export type FunctionEntry = {
  id: string;
  module: string;
  moduleId: string;
  name: string;
  today: string;
  decision: Decision;
  notes?: string;
  routes: string[];
};

const F = (
  id: string,
  module: string,
  moduleId: string,
  name: string,
  today: string,
  decision: Decision,
  notes: string | undefined,
  routes: string[]
): FunctionEntry => ({ id, module, moduleId, name, today, decision, notes, routes });

export const CHANGELOG: FunctionEntry[] = [
  // F1 Homepage
  F("F1.1", "Homepage", "F1", "Featured / banner area", "Admin uploads banners, shown at top of homepage", "keep", undefined, ["/"]),
  F("F1.2", "Homepage", "F1", "“No Reserve Auctions” grid", "Pulls 100 live auctions where auction_status=0 and end time in future", "change", "Lazy-load 12 at a time, infinite scroll", ["/"]),
  F("F1.3", "Homepage", "F1", "“Show More” auction button", "Loads next batch of auctions on click", "change", "Replaced by infinite scroll on desktop, button on mobile", ["/"]),
  F("F1.4", "Homepage", "F1", "Category quick-links", "Hardcoded category shortcuts in header", "change", "Driven by CMS, mega-menu with imagery", ["/", "/browse"]),
  F("F1.5", "Homepage", "F1", "Currency selector", "Switches displayed currency (data still in USD)", "keep", "Display-only conversion", ["/", "/browse", "/auction/[id]", "/cart", "/checkout"]),
  F("F1.6", "Homepage", "F1", "Language selector", "Multi-language UI (table languages)", "change", "Pending client decision on which langs to support", ["/", "/help"]),

  // F2 Browse / search
  F("F2.1", "Browse & search", "F2", "Browse by category", "Tree of categories from categories table", "keep", undefined, ["/browse"]),
  F("F2.2", "Browse & search", "F2", "Search by keyword", "Searches product name only, plain LIKE query", "change", "Upgrade to fuzzy + filter search (Meilisearch / Postgres trigram)", ["/browse"]),
  F("F2.3", "Browse & search", "F2", "Filter (price, metal, stone, carat, etc.)", "URL-driven filter; rebuilds SQL on each click", "change", "Faceted filters with counts, instant client-side pre-filter", ["/browse"]),
  F("F2.4", "Browse & search", "F2", "Sort (newest, ending soon, price)", "URL parameter; orders SQL result", "keep", undefined, ["/browse"]),
  F("F2.5", "Browse & search", "F2", "Pagination", "Page-number style (Next/Previous/1 2 3…)", "change", "Infinite scroll with sentinel + “jump to page” fallback for SEO", ["/browse"]),
  F("F2.6", "Browse & search", "F2", "Recently viewed products", "Stored in browser cookie", "keep", "Move to localStorage with TTL", ["/browse"]),

  // F3 Auction detail
  F("F3.1", "Auction detail", "F3", "Image gallery (main + thumbnails)", "Pulled from /images/products/originals/", "keep", undefined, ["/auction/[id]"]),
  F("F3.2", "Auction detail", "F3", "Image zoom / lightbox", "jQuery lightbox plugin", "change", "Replace jQuery plugin with modern React zoom (yet-another-react-lightbox)", ["/auction/[id]"]),
  F("F3.3", "Auction detail", "F3", "Product description (long, attributes, specs)", "Rich-text from admin", "keep", undefined, ["/auction/[id]"]),
  F("F3.4", "Auction detail", "F3", "Live current bid + countdown timer", "Polls server every few seconds via AJAX", "change", "WebSocket for instant updates — eliminates poll lag and reduces load", ["/auction/[id]"]),
  F("F3.5", "Auction detail", "F3", "Place bid", "“Bid Now” button → enters amount → submits", "keep", undefined, ["/auction/[id]"]),
  F("F3.6", "Auction detail", "F3", "Set max auto-bid (proxy)", "Enter your max; system bids on your behalf up to it", "keep", undefined, ["/auction/[id]"]),
  F("F3.7", "Auction detail", "F3", "Buy It Now", "Skip bidding, buy at fixed price (if available)", "keep", undefined, ["/auction/[id]"]),
  F("F3.8", "Auction detail", "F3", "Submit Best Offer", "Make a private offer below asking", "keep", undefined, ["/auction/[id]"]),
  F("F3.9", "Auction detail", "F3", "Add to watchlist", "Save auction to “My Watchlist”", "keep", undefined, ["/auction/[id]", "/account"]),
  F("F3.10", "Auction detail", "F3", "Bid history (public)", "Shows masked bidder names + amounts + times", "keep", undefined, ["/auction/[id]"]),
  F("F3.11", "Auction detail", "F3", "“Email a friend” share", "Sends product link via email", "remove", "Legacy feature, low usage; replaced by native share + copy-link", ["/auction/[id]"]),
  F("F3.12", "Auction detail", "F3", "Related products", "Hardcoded “you might also like” block", "change", "Algorithmic: same category + similar carat/metal", ["/auction/[id]"]),
  F("F3.13", "Auction detail", "F3", "Anti-snipe time extension", "If bid placed in last X seconds, auction extends", "change", "Confirm extend window (default 60s); show banner when armed", ["/auction/[id]"]),

  // F4 Auth
  F("F4.1", "Account auth", "F4", "Register new account", "Email + password + basic info, MD5 password hash", "change", "Migrate to bcrypt/argon2 in v2; force re-hash on next login", ["/auth/register"]),
  F("F4.2", "Account auth", "F4", "Login", "Email + password; sets session", "keep", undefined, ["/auth/login"]),
  F("F4.3", "Account auth", "F4", "“Remember me” cookie", "Keeps user logged in across browser sessions", "keep", "Use rotating refresh token", ["/auth/login"]),
  F("F4.4", "Account auth", "F4", "Forgot password", "Emails a reset link", "keep", undefined, ["/auth/login"]),
  F("F4.5", "Account auth", "F4", "Reset password", "Token-based reset form", "keep", undefined, ["/auth/login"]),
  F("F4.6", "Account auth", "F4", "Email verification on signup", "New users receive a confirmation email", "keep", undefined, ["/auth/register"]),
  F("F4.7", "Account auth", "F4", "Social login (Google/Facebook)", "NOT in legacy — proposed for v2", "add", "Google + Facebook OAuth via NextAuth", ["/auth/login", "/auth/register"]),

  // F5 Customer dashboard
  F("F5.1", "Customer dashboard", "F5", "View / edit profile", "Name, email, phone, etc.", "keep", undefined, ["/account"]),
  F("F5.2", "Customer dashboard", "F5", "Address book (multiple shipping/billing)", "Add / edit / delete addresses", "keep", undefined, ["/account"]),
  F("F5.3", "Customer dashboard", "F5", "Saved payment methods", "Stored card profiles", "change", "Use Stripe vaulting (PCI-compliant); never touch raw PAN", ["/account", "/checkout"]),
  F("F5.4", "Customer dashboard", "F5", "My active bids", "List of auctions I’m currently bidding on", "keep", undefined, ["/account"]),
  F("F5.5", "Customer dashboard", "F5", "My won bids / pending payment", "Auctions I won, awaiting payment", "keep", undefined, ["/account"]),
  F("F5.6", "Customer dashboard", "F5", "My watchlist", "Auctions I’m watching", "keep", undefined, ["/account"]),
  F("F5.7", "Customer dashboard", "F5", "Order history", "Past purchases / shipped items", "keep", undefined, ["/account"]),
  F("F5.8", "Customer dashboard", "F5", "Loyalty / store points", "Earn / spend points (customers_points)", "keep", undefined, ["/account", "/cart"]),
  F("F5.9", "Customer dashboard", "F5", "Best Offer history", "My Best Offers and their status", "keep", undefined, ["/account"]),
  F("F5.10", "Customer dashboard", "F5", "Newsletter subscription toggle", "Opt in / out", "keep", undefined, ["/account", "/notifications"]),

  // F6 Cart
  F("F6.1", "Cart", "F6", "Add to cart", "From product page or won-bid page", "keep", undefined, ["/auction/[id]", "/cart"]),
  F("F6.2", "Cart", "F6", "Update quantity", "(Most auction items are quantity = 1)", "keep", undefined, ["/cart"]),
  F("F6.3", "Cart", "F6", "Remove from cart", "", "keep", undefined, ["/cart"]),
  F("F6.4", "Cart", "F6", "Apply coupon code", "From coupon table", "keep", undefined, ["/cart"]),
  F("F6.5", "Cart", "F6", "Apply store points", "Use earned points as discount", "keep", undefined, ["/cart"]),
  F("F6.6", "Cart", "F6", "Save cart for later", "Cart persists for logged-in users", "keep", undefined, ["/cart"]),

  // F7 Checkout
  F("F7.1", "Checkout", "F7", "Choose shipping address", "From address book or new", "keep", undefined, ["/checkout"]),
  F("F7.2", "Checkout", "F7", "Choose shipping method (USPS rate)", "Pulls live rates from USPS", "change", "Multi-carrier (USPS + FedEx + DHL + UPS) with live rate compare", ["/checkout"]),
  F("F7.3", "Checkout", "F7", "Tax calculation", "Based on shipping zone", "keep", undefined, ["/checkout"]),
  F("F7.4", "Checkout", "F7", "7.17% handling/buyer fee", "Hardcoded surcharge on every order", "change", "Confirm if still applies; if yes, surface in cart not at checkout (Trustpilot complaint)", ["/cart", "/checkout"]),
  F("F7.5", "Checkout", "F7", "Pay with Stripe (credit card)", "Stripe PaymentIntent flow", "keep", "Add Apple Pay / Google Pay", ["/checkout"]),
  F("F7.6", "Checkout", "F7", "Pay with PayPal", "PayPal Express Checkout", "keep", undefined, ["/checkout"]),
  F("F7.7", "Checkout", "F7", "Pay with bank transfer / COD", "Mark order as pending, manual confirmation", "keep", undefined, ["/checkout"]),
  F("F7.8", "Checkout", "F7", "Pay with eGift card", "Redeem eGift balance", "keep", undefined, ["/checkout"]),
  F("F7.9", "Checkout", "F7", "Order confirmation email", "Sent after successful payment", "keep", undefined, ["/checkout"]),
  F("F7.10", "Checkout", "F7", "Multi-cart checkout (multiple won items)", "Combine multiple won auctions into one order", "keep", undefined, ["/cart", "/checkout"]),

  // F8 Static pages
  F("F8.1", "Static pages", "F8", "About Us", "Static HTML", "keep", undefined, ["/help"]),
  F("F8.2", "Static pages", "F8", "How auctions work / Help / FAQ", "Static HTML", "keep", undefined, ["/help"]),
  F("F8.3", "Static pages", "F8", "Shipping & returns policy", "Static HTML", "change", "Rewrite to address Trustpilot shipping complaints; link tracking flow", ["/help"]),
  F("F8.4", "Static pages", "F8", "Privacy & Terms", "Static HTML", "keep", undefined, ["/help"]),
  F("F8.5", "Static pages", "F8", "Contact form", "Sends email to staff", "change", "Add ticket ID + auto-reply with SLA expectation", ["/help"]),
  F("F8.6", "Static pages", "F8", "Customer feedback / testimonials", "Customer-submitted reviews", "keep", undefined, ["/help"]),
  F("F8.7", "Static pages", "F8", "Blog / news (video_product_page?)", "Article posts with images/video", "change", "Confirm if used; if not, remove", ["/help"]),

  // F9 Notifications
  F("F9.1", "Notifications", "F9", "Welcome email after register", "", "keep", undefined, ["/notifications", "/auth/register"]),
  F("F9.2", "Notifications", "F9", "Email verification link", "", "keep", undefined, ["/notifications"]),
  F("F9.3", "Notifications", "F9", "Outbid notification", "“You’ve been outbid on auction X”", "keep", undefined, ["/notifications"]),
  F("F9.4", "Notifications", "F9", "Won-auction notification", "“You won! Pay within 7 days”", "keep", undefined, ["/notifications"]),
  F("F9.5", "Notifications", "F9", "Payment received confirmation", "", "keep", undefined, ["/notifications"]),
  F("F9.6", "Notifications", "F9", "Item shipped + tracking", "", "change", "Include carrier-agnostic tracking link, addresses Trustpilot complaints", ["/notifications"]),
  F("F9.7", "Notifications", "F9", "Reminder to pay (if unpaid)", "", "keep", undefined, ["/notifications"]),
  F("F9.8", "Notifications", "F9", "Best Offer accepted/rejected", "", "keep", undefined, ["/notifications"]),
  F("F9.9", "Notifications", "F9", "Newsletter / promo emails", "", "keep", undefined, ["/notifications"]),
  F("F9.10", "Notifications", "F9", "SMS notifications", "NOT in legacy — proposed for v2", "add", "Twilio for outbid + won + shipped events; opt-in", ["/notifications", "/account"]),

  // A1 Admin auth
  F("A1.1", "Admin auth", "A1", "Admin login", "Username + password (HTTP basic auth + session)", "change", "Drop HTTP basic; modern session + cookie", ["/admin/settings"]),
  F("A1.2", "Admin auth", "A1", "Admin logout", "", "keep", undefined, ["/admin/settings"]),
  F("A1.3", "Admin auth", "A1", "Add new admin user", "Set username, password, privileges", "keep", undefined, ["/admin/settings"]),
  F("A1.4", "Admin auth", "A1", "Edit admin (change password, privileges)", "", "keep", undefined, ["/admin/settings"]),
  F("A1.5", "Admin auth", "A1", "Disable / delete admin", "", "keep", undefined, ["/admin/settings"]),
  F("A1.6", "Admin auth", "A1", "Manage privilege groups (administrators_action)", "Per-page action codes", "change", "Replace with role-based access control (RBAC) — roles: SuperAdmin, Ops, Catalog, Support, Read-only", ["/admin/settings"]),
  F("A1.7", "Admin auth", "A1", "View admin login activity log", "", "keep", undefined, ["/admin/logs"]),
  F("A1.8", "Admin auth", "A1", "Two-factor authentication for admins", "NOT in legacy — proposed for v2", "add", "TOTP (Google Authenticator) — strongly recommended", ["/admin/settings"]),

  // A2 Product mgmt
  F("A2.1", "Product mgmt", "A2", "Add new product", "Single-product form", "keep", undefined, ["/admin/products"]),
  F("A2.2", "Product mgmt", "A2", "Edit product", "Name, description, price, attributes, images", "keep", undefined, ["/admin/products"]),
  F("A2.3", "Product mgmt", "A2", "Bulk upload products via Excel", "UpLoad_Excel", "change", "Modern XLSX/CSV importer with preview + validation + dry-run", ["/admin/products"]),
  F("A2.4", "Product mgmt", "A2", "Bulk export products to Excel", "", "keep", undefined, ["/admin/products"]),
  F("A2.5", "Product mgmt", "A2", "Manage product images (upload, reorder, delete)", "", "change", "Drag-and-drop reorder, multi-upload, automatic WebP/AVIF generation", ["/admin/products"]),
  F("A2.6", "Product mgmt", "A2", "Manage categories (tree)", "Add / edit / delete / reorder", "keep", undefined, ["/admin/products"]),
  F("A2.7", "Product mgmt", "A2", "Manage product tags", "", "keep", undefined, ["/admin/products"]),
  F("A2.8", "Product mgmt", "A2", "Manage product attributes / options", "(size, length, etc.)", "keep", undefined, ["/admin/products"]),
  F("A2.9", "Product mgmt", "A2", "Set retail price (PJR)", "Public retail reference", "change", "Audit displayed JPR values (Trustpilot complaint about inflated reference prices)", ["/admin/products"]),
  F("A2.10", "Product mgmt", "A2", "Hide / unhide product", "Make invisible to customers", "keep", undefined, ["/admin/products"]),
  F("A2.11", "Product mgmt", "A2", "Duplicate product", "Copy as starting point", "keep", undefined, ["/admin/products"]),
  F("A2.12", "Product mgmt", "A2", "Delete product", "Soft or hard delete", "change", "Soft-delete only; hard-delete restricted to SuperAdmin + 30-day grace", ["/admin/products"]),

  // A3 Auction mgmt
  F("A3.1", "Auction mgmt", "A3", "Post product to auction", "Pick product → set start price, reserve, end time", "keep", undefined, ["/admin/auctions"]),
  F("A3.2", "Auction mgmt", "A3", "Auto-shelve / scheduled posting", "Bulk schedule auctions to go live", "keep", undefined, ["/admin/auctions"]),
  F("A3.3", "Auction mgmt", "A3", "Edit live auction (price, end time, etc.)", "", "change", "Restrict to non-bid-affecting fields once first bid placed", ["/admin/auctions"]),
  F("A3.4", "Auction mgmt", "A3", "Cancel / pull auction", "", "keep", "Require reason + audit log entry", ["/admin/auctions"]),
  F("A3.5", "Auction mgmt", "A3", "Reopen ended auction", "", "keep", undefined, ["/admin/auctions"]),
  F("A3.6", "Auction mgmt", "A3", "Batch create auctions", "From Excel / multiselect", "keep", undefined, ["/admin/auctions"]),
  F("A3.7", "Auction mgmt", "A3", "Set reserve price", "Hidden minimum", "keep", undefined, ["/admin/auctions"]),
  F("A3.8", "Auction mgmt", "A3", "Set Buy It Now price", "", "keep", undefined, ["/admin/auctions"]),
  F("A3.9", "Auction mgmt", "A3", "Set bid increment tier", "Per-auction or default tier", "keep", undefined, ["/admin/auctions"]),
  F("A3.10", "Auction mgmt", "A3", "Set anti-snipe extend rule", "When/how much auction extends", "keep", undefined, ["/admin/auctions"]),
  F("A3.11", "Auction mgmt", "A3", "Cancel a specific bid", "(e.g. fraud / mistake)", "keep", "Audit log + customer notification", ["/admin/auctions"]),
  F("A3.12", "Auction mgmt", "A3", "View live auction status & bid log", "Real-time dashboard", "change", "WebSocket-driven live monitor with bid stream", ["/admin/auctions"]),
  F("A3.13", "Auction mgmt", "A3", "Force end auction", "Manual trigger", "keep", undefined, ["/admin/auctions"]),
  F("A3.14", "Auction mgmt", "A3", "Resync auction state", "(Used when timer drifts)", "remove", "Should not be needed in v2 with WebSocket + monotonic clock", ["/admin/auctions"]),

  // A4 Inventory
  F("A4.1", "Inventory", "A4", "Add inventory item (with cost, location)", "", "keep", undefined, ["/admin/products"]),
  F("A4.2", "Inventory", "A4", "Bulk import inventory via Excel", "post_add_hk_inventory", "keep", undefined, ["/admin/products"]),
  F("A4.3", "Inventory", "A4", "Export inventory to Excel", "", "keep", undefined, ["/admin/products"]),
  F("A4.4", "Inventory", "A4", "Packing for transport (HK / mainland)", "Generate packing list", "keep", undefined, ["/admin/orders"]),
  F("A4.5", "Inventory", "A4", "Stock count / reconciliation", "", "keep", undefined, ["/admin/products"]),
  F("A4.6", "Inventory", "A4", "Stock movement history", "", "keep", undefined, ["/admin/logs"]),
  F("A4.7", "Inventory", "A4", "Mark item as sold / shipped / returned", "", "keep", undefined, ["/admin/orders"]),
  F("A4.8", "Inventory", "A4", "Low-stock alerts", "NOT in legacy — proposed for v2", "add", "Email + dashboard banner when SKU drops below threshold", ["/admin", "/admin/products"]),

  // A5 Customer mgmt
  F("A5.1", "Customer mgmt", "A5", "Search customer (by name/email/ID)", "", "keep", undefined, ["/admin/customers"]),
  F("A5.2", "Customer mgmt", "A5", "View customer detail (orders, bids, points)", "", "keep", undefined, ["/admin/customers"]),
  F("A5.3", "Customer mgmt", "A5", "Edit customer info", "", "keep", undefined, ["/admin/customers"]),
  F("A5.4", "Customer mgmt", "A5", "Suspend / ban customer", "Block from bidding/buying", "keep", undefined, ["/admin/customers"]),
  F("A5.5", "Customer mgmt", "A5", "Reset customer password", "Manual reset", "keep", undefined, ["/admin/customers"]),
  F("A5.6", "Customer mgmt", "A5", "Adjust customer points balance", "Add/remove store points", "keep", "Audit log entry required", ["/admin/customers"]),
  F("A5.7", "Customer mgmt", "A5", "Send message to customer", "", "keep", undefined, ["/admin/customers"]),
  F("A5.8", "Customer mgmt", "A5", "Customer notes (internal)", "Staff notes on a customer", "keep", undefined, ["/admin/customers"]),
  F("A5.9", "Customer mgmt", "A5", "Export customer list to Excel", "", "keep", undefined, ["/admin/customers"]),
  F("A5.10", "Customer mgmt", "A5", "View customer login history", "", "keep", undefined, ["/admin/customers", "/admin/logs"]),

  // A6 Orders
  F("A6.1", "Orders", "A6", "View all orders / invoices", "List with filters", "keep", undefined, ["/admin/orders"]),
  F("A6.2", "Orders", "A6", "Generate invoice from won auction", "", "keep", undefined, ["/admin/orders"]),
  F("A6.3", "Orders", "A6", "Edit invoice (line items, prices)", "", "keep", undefined, ["/admin/orders"]),
  F("A6.4", "Orders", "A6", "Pre-invoice (estimate before payment)", "", "keep", undefined, ["/admin/orders"]),
  F("A6.5", "Orders", "A6", "Mark invoice paid (manual)", "For wire/COD payments", "keep", undefined, ["/admin/orders"]),
  F("A6.6", "Orders", "A6", "Process refund", "Partial or full", "keep", "Stripe + PayPal refund APIs", ["/admin/orders"]),
  F("A6.7", "Orders", "A6", "Print invoice PDF", "", "keep", undefined, ["/admin/orders"]),
  F("A6.8", "Orders", "A6", "Email invoice to customer", "", "keep", undefined, ["/admin/orders"]),
  F("A6.9", "Orders", "A6", "Combine multiple invoices into one", "(Multi-cart)", "keep", undefined, ["/admin/orders"]),
  F("A6.10", "Orders", "A6", "Order status workflow", "New → Paid → Shipped → Delivered", "change", "Add Returned + Refunded states; visualize as kanban", ["/admin/orders"]),

  // A7 Best Offer
  F("A7.1", "Best Offer", "A7", "View incoming Best Offers", "", "keep", undefined, ["/admin/offers"]),
  F("A7.2", "Best Offer", "A7", "Accept / reject Best Offer", "Triggers email + invoice", "keep", undefined, ["/admin/offers"]),
  F("A7.3", "Best Offer", "A7", "Counter-offer", "Send a different price back", "keep", undefined, ["/admin/offers"]),
  F("A7.4", "Best Offer", "A7", "Best Offer auto-rules", "Auto-accept above X%, reject below Y%", "keep", undefined, ["/admin/offers"]),
  F("A7.5", "Best Offer", "A7", "Second offer (post-auction reduced offer)", "", "keep", undefined, ["/admin/offers"]),

  // A8 Reports
  F("A8.1", "Reports", "A8", "Auction profit report", "Per-auction P&L", "keep", undefined, ["/admin/reports"]),
  F("A8.2", "Reports", "A8", "Sales by date range", "", "keep", undefined, ["/admin/reports"]),
  F("A8.3", "Reports", "A8", "Sales by category", "", "keep", undefined, ["/admin/reports"]),
  F("A8.4", "Reports", "A8", "Sales by customer", "Top customers", "keep", undefined, ["/admin/reports"]),
  F("A8.5", "Reports", "A8", "Inventory aging report", "How long items have been listed", "keep", undefined, ["/admin/reports"]),
  F("A8.6", "Reports", "A8", "Bid activity report", "Bids per day / hour", "keep", undefined, ["/admin/reports"]),
  F("A8.7", "Reports", "A8", "Tax summary report", "For accounting", "keep", undefined, ["/admin/reports"]),
  F("A8.8", "Reports", "A8", "Custom calculator (calculate.php)", "Margin / pricing calculator", "keep", undefined, ["/admin/reports"]),

  // A9 Content
  F("A9.1", "Content & site", "A9", "Manage homepage banners", "Top, footer, feature areas", "keep", undefined, ["/admin/settings"]),
  F("A9.2", "Content & site", "A9", "Manage product-page banner", "Per-category ads", "keep", undefined, ["/admin/settings"]),
  F("A9.3", "Content & site", "A9", "Manage advertisement areas (top/feature/footer)", "", "keep", undefined, ["/admin/settings"]),
  F("A9.4", "Content & site", "A9", "Manage static pages content", "About, FAQ, etc.", "keep", undefined, ["/admin/settings"]),
  F("A9.5", "Content & site", "A9", "Manage blog posts", "If used", "change", "Confirm need; if kept, ship MDX-driven blog", ["/admin/settings"]),
  F("A9.6", "Content & site", "A9", "Manage navigation menus", "", "keep", undefined, ["/admin/settings"]),
  F("A9.7", "Content & site", "A9", "Manage video product page", "Product videos", "keep", undefined, ["/admin/products"]),
  F("A9.8", "Content & site", "A9", "SEO meta (title/description per page)", "", "change", "Auto-fill from product attributes; structured data (Product, Offer)", ["/admin/settings"]),

  // A10 Coupons
  F("A10.1", "Coupons", "A10", "Create coupon (% or $ off)", "", "keep", undefined, ["/admin/coupons"]),
  F("A10.2", "Coupons", "A10", "Set coupon validity (date, usage limit, min spend)", "", "keep", undefined, ["/admin/coupons"]),
  F("A10.3", "Coupons", "A10", "Edit / disable coupon", "", "keep", undefined, ["/admin/coupons"]),
  F("A10.4", "Coupons", "A10", "View coupon usage", "Who used, when", "keep", undefined, ["/admin/coupons"]),
  F("A10.5", "Coupons", "A10", "Bulk-generate single-use codes", "", "keep", undefined, ["/admin/coupons"]),

  // A11 Tax & shipping
  F("A11.1", "Tax & shipping", "A11", "Manage tax classes", "Define tax categories", "keep", undefined, ["/admin/settings"]),
  F("A11.2", "Tax & shipping", "A11", "Manage tax rates", "Per zone", "keep", undefined, ["/admin/settings"]),
  F("A11.3", "Tax & shipping", "A11", "Manage tax zones", "Country/state mapping", "keep", undefined, ["/admin/settings"]),
  F("A11.4", "Tax & shipping", "A11", "Manage countries", "Enable/disable countries", "keep", undefined, ["/admin/settings"]),
  F("A11.5", "Tax & shipping", "A11", "Manage shipping zones", "", "keep", undefined, ["/admin/settings"]),
  F("A11.6", "Tax & shipping", "A11", "USPS rate config", "API key, account", "keep", undefined, ["/admin/settings"]),
  F("A11.7", "Tax & shipping", "A11", "Generate USPS shipping label", "", "change", "Multi-carrier labels", ["/admin/orders"]),
  F("A11.8", "Tax & shipping", "A11", "Print packing slip", "", "keep", undefined, ["/admin/orders"]),
  F("A11.9", "Tax & shipping", "A11", "Multi-carrier support", "NOT in legacy — proposed for v2 (FedEx/DHL/UPS)", "add", "EasyPost or Shippo aggregator", ["/admin/settings", "/admin/orders"]),

  // A12 Email & comms
  F("A12.1", "Email & comms", "A12", "Manage email templates", "Edit subject + body per event", "keep", undefined, ["/admin/settings"]),
  F("A12.2", "Email & comms", "A12", "Manage common-language phrases", "UI strings for multi-lang", "keep", undefined, ["/admin/settings"]),
  F("A12.3", "Email & comms", "A12", "Send broadcast email to customer segment", "Newsletter / promo blast", "keep", undefined, ["/admin/settings"]),
  F("A12.4", "Email & comms", "A12", "Email preview", "Test send before broadcast", "keep", undefined, ["/admin/settings"]),
  F("A12.5", "Email & comms", "A12", "Email open / click tracking", "NOT in legacy — proposed for v2", "add", "Per-template open/click metrics", ["/admin/settings", "/admin/reports"]),

  // A13 Stones / metals
  F("A13.1", "Stones & metals", "A13", "Manage stone master list", "Type, cut, clarity, color", "keep", undefined, ["/admin/settings"]),
  F("A13.2", "Stones & metals", "A13", "Bulk import stones", "", "keep", undefined, ["/admin/settings"]),
  F("A13.3", "Stones & metals", "A13", "Auto-generate stone codes", "add_stone_zidong", "keep", undefined, ["/admin/settings"]),
  F("A13.4", "Stones & metals", "A13", "Manage metal types", "Gold / silver / platinum + karat", "keep", undefined, ["/admin/settings"]),
  F("A13.5", "Stones & metals", "A13", "Manage product specifications (cert, weight, dim.)", "", "keep", undefined, ["/admin/settings"]),

  // A14 Manufacturer
  F("A14.1", "Manufacturer", "A14", "Manage manufacturer list", "", "keep", undefined, ["/admin/settings"]),
  F("A14.2", "Manufacturer", "A14", "Manufacturer SKU code mapping", "", "keep", undefined, ["/admin/settings"]),
  F("A14.3", "Manufacturer", "A14", "Cost-of-goods per manufacturer", "", "keep", undefined, ["/admin/reports"]),

  // A15 Logs
  F("A15.1", "Logs & audit", "A15", "Admin action log", "Who changed what, when", "keep", undefined, ["/admin/logs"]),
  F("A15.2", "Logs & audit", "A15", "Customer login attempt log", "", "keep", undefined, ["/admin/logs"]),
  F("A15.3", "Logs & audit", "A15", "Bid audit log", "Every bid placed", "keep", undefined, ["/admin/logs"]),
  F("A15.4", "Logs & audit", "A15", "Email send log", "Sent / failed / bounced", "keep", undefined, ["/admin/logs"]),
  F("A15.5", "Logs & audit", "A15", "Payment webhook log", "NOT in legacy — proposed for v2", "add", "Required for Stripe/PayPal — replay + signature verify", ["/admin/logs"]),

  // A16 Channel integrations
  F("A16.1", "Channel sync", "A16", "eBay listing sync", "(If still used)", "change", "Confirm still active; if not, remove", ["/admin/settings"]),
  F("A16.2", "Channel sync", "A16", "Amazon listing sync", "(If still used)", "change", "Confirm still active; if not, remove", ["/admin/settings"]),
  F("A16.3", "Channel sync", "A16", "Shopify / other marketplace", "NOT in legacy — proposed for v2", "add", "Optional: Shopify mirror catalog for retail buyers", ["/admin/settings"]),

  // A17 Backup
  F("A17.1", "Backup & maint", "A17", "Manual database backup", "mysql-* scripts", "change", "Automated nightly + on-demand; off-site to S3 + lifecycle", ["/admin/settings"]),
  F("A17.2", "Backup & maint", "A17", "Excel data backup", "", "keep", undefined, ["/admin/settings"]),
  F("A17.3", "Backup & maint", "A17", "Fix-data scripts (fix_*, xiufu-*)", "One-off data repair tools", "remove", "Patch in code with proper migrations", ["/admin/settings"]),
  F("A17.4", "Backup & maint", "A17", "Cache clear / re-cache", "", "keep", undefined, ["/admin/settings"]),
  F("A17.5", "Backup & maint", "A17", "Image regeneration (thumbnails)", "", "keep", undefined, ["/admin/settings"]),

  // A18 Dashboard
  F("A18.1", "Admin dashboard", "A18", "KPI dashboard (live auctions, sales today, new customers)", "", "keep", undefined, ["/admin"]),
  F("A18.2", "Admin dashboard", "A18", "Recent activity feed", "New bids, new orders, new customers", "keep", undefined, ["/admin"]),
  F("A18.3", "Admin dashboard", "A18", "Pending tasks (offers to review, refunds, etc.)", "", "keep", undefined, ["/admin"]),

  // S1 Auction lifecycle
  F("S1.1", "Auction lifecycle", "S1", "Auto-publish scheduled auctions", "Cron: auction_start_bid_time reached → status = live", "keep", undefined, ["/admin/auctions"]),
  F("S1.2", "Auction lifecycle", "S1", "Auto-end auctions", "Cron: auction_end_bid_time reached → close + determine winner", "keep", undefined, ["/admin/auctions"]),
  F("S1.3", "Auction lifecycle", "S1", "Auto-create invoice for winner", "After auction ends", "keep", undefined, ["/admin/orders"]),
  F("S1.4", "Auction lifecycle", "S1", "Auto-charge saved card on win", "NOT in legacy — proposed for v2", "add", "Opt-in; uses Stripe vault — reduces unpaid invoices", ["/admin/orders", "/account"]),

  // S2 Email automation
  F("S2.1", "Email automation", "S2", "Daily “abandoned cart” reminder", "Email customers with items in cart > 1 day", "keep", undefined, ["/admin/settings"]),
  F("S2.2", "Email automation", "S2", "Daily “unpaid invoice” reminder", "After 3 / 5 / 7 days", "keep", undefined, ["/admin/settings"]),
  F("S2.3", "Email automation", "S2", "Weekly newsletter", "Auto-send on schedule", "keep", undefined, ["/admin/settings"]),
  F("S2.4", "Email automation", "S2", "Outbid notification batching", "Bundle multiple outbid events into one email", "keep", undefined, ["/admin/settings"]),

  // S3 Data export
  F("S3.1", "Data export", "S3", "Nightly auction export to Excel", "export_auctions_cron.php", "keep", undefined, ["/admin/reports"]),
  F("S3.2", "Data export", "S3", "Daily sales report email to staff", "", "keep", undefined, ["/admin/reports"]),
  F("S3.3", "Data export", "S3", "Inventory snapshot to Excel", "", "keep", undefined, ["/admin/reports"]),

  // S4 Maintenance
  F("S4.1", "Maintenance jobs", "S4", "DB backup (nightly)", "", "keep", undefined, ["/admin/settings", "/admin/jobs"]),
  F("S4.2", "Maintenance jobs", "S4", "Image cleanup (orphaned files)", "", "keep", undefined, ["/admin/settings", "/admin/jobs"]),
  F("S4.3", "Maintenance jobs", "S4", "Session table cleanup", "", "keep", undefined, ["/admin/settings", "/admin/jobs"]),

  // ───────────────────────────────────────
  // NEW v2 — additions beyond the legacy doc
  // ───────────────────────────────────────

  // F2 — Search upgrades
  F("F2.7", "Browse & search", "F2", "AI semantic search", "Not in legacy", "add", "Natural-language: 'gold ring under $500 with green stone' → ranked results via embeddings", ["/browse"]),
  F("F2.8", "Browse & search", "F2", "Visual / image search", "Not in legacy", "add", "Upload a photo, find visually similar lots (CLIP embeddings)", ["/browse"]),
  F("F2.9", "Browse & search", "F2", "Saved searches with alerts", "Not in legacy", "add", "Persisted query → email/SMS when matching new lots list", ["/browse", "/account"]),

  // F3 — Detail page upgrades
  F("F3.14", "Auction detail", "F3", "Price history & comparables", "Not in legacy", "add", "Show last-30 sold prices for similar lots, with sparkline", ["/auction/[id]"]),
  F("F3.15", "Auction detail", "F3", "AR try-on (rings, necklaces)", "Not in legacy", "add", "WebXR: see the piece on your hand/neck via webcam", ["/auction/[id]"]),
  F("F3.16", "Auction detail", "F3", "Digital authenticity certificate", "Not in legacy", "add", "QR-linked tamper-proof PDF stored on cert.jewelryroom.com", ["/auction/[id]"]),
  F("F3.17", "Auction detail", "F3", "Smart bid suggestion", "Not in legacy", "add", "ML model suggests max bid + shows win-probability for similar lots", ["/auction/[id]"]),
  F("F3.18", "Auction detail", "F3", "360° spin viewer", "Not in legacy", "add", "Drag to rotate; loads 36 frames lazily", ["/auction/[id]"]),

  // F5 — Loyalty + social
  F("F5.11", "Customer dashboard", "F5", "Loyalty tier (Bronze→Platinum)", "Not in legacy", "add", "Tier perks: free shipping, early access, dedicated specialist", ["/account"]),
  F("F5.12", "Customer dashboard", "F5", "Referral program", "Not in legacy", "add", "Share code → both parties earn 500 points on first win", ["/account"]),
  F("F5.13", "Customer dashboard", "F5", "Public collector profile (opt-in)", "Not in legacy", "add", "Showcase wins, follow other collectors", ["/account"]),

  // F7 — Checkout upgrades
  F("F7.11", "Checkout", "F7", "Pay in installments (Affirm/Klarna)", "Not in legacy", "add", "0% APR up to 24mo on lots > $300", ["/checkout"]),
  F("F7.12", "Checkout", "F7", "Carbon-neutral shipping", "Not in legacy", "add", "Verified offset via CarbonClick (~$0.40 per order)", ["/checkout"]),
  F("F7.13", "Checkout", "F7", "Apple Pay / Google Pay express", "Not in legacy", "add", "One-tap checkout for returning customers", ["/checkout"]),

  // F8 — Concierge
  F("F8.8", "Static pages", "F8", "Live concierge chat", "Not in legacy", "add", "In-house specialist on lots > $5k; offline → ticket", ["/help", "/auction/[id]"]),

  // F10 — New module: Discovery
  F("F10.1", "Discovery", "F10", "Auction calendar (week view)", "Not in legacy", "add", "Filter by ending day, set reminders", ["/calendar"]),
  F("F10.2", "Discovery", "F10", "PWA install / offline browse", "Not in legacy", "add", "Add-to-homescreen, offline cache for watched lots", ["/"]),
  F("F10.3", "Discovery", "F10", "Editorial guides (estate jewelry 101)", "Not in legacy", "add", "Long-form magazine-style content for SEO + trust", ["/help"]),

  // A2 — Admin AI assist
  F("A2.13", "Product mgmt", "A2", "AI catalog assist (description writer)", "Not in legacy", "add", "Generates description + SEO meta from photos + attributes", ["/admin/products"]),
  F("A2.14", "Product mgmt", "A2", "Counterfeit detection on import", "Not in legacy", "add", "Flag stones/marks that don't match catalog reference data", ["/admin/products"]),

  // A3 — Live auction rooms
  F("A3.15", "Auction mgmt", "A3", "Live auction rooms (video stream)", "Not in legacy", "add", "Host scheduled live events; up to 1k concurrent viewers", ["/admin/auctions"]),
  F("A3.16", "Auction mgmt", "A3", "Bid pace monitor + fraud alerts", "Not in legacy", "add", "Detect shill bidding patterns in real time", ["/admin/auctions", "/admin/logs"]),

  // A18 — Admin dashboard
  F("A18.4", "Admin dashboard", "A18", "Real-time anomaly alerts", "Not in legacy", "add", "Webhook failures, payment spikes, login anomalies — pushed to Slack/email", ["/admin"]),
  F("A18.5", "Admin dashboard", "A18", "Customizable widgets", "Not in legacy", "add", "Drag-and-drop dashboard composition per admin", ["/admin"]),

  // A19 — Background jobs (formerly hidden)
  F("A19.1", "Jobs monitor", "A19", "Background jobs monitor", "Not in legacy", "add", "Live status + retry for cron jobs S1–S4", ["/admin/jobs"]),
  F("A19.2", "Jobs monitor", "A19", "On-demand job trigger", "Not in legacy", "add", "Run any scheduled job manually with audit", ["/admin/jobs"]),

  // A20 — AI Assistant (admin)
  F("A20.1", "AI assistant", "A20", "AI Assist · Plan mode (default)", "Not in legacy", "add", "Read-only: analyze sales, suggest prices, flag anomalies, draft messages, recommend reorders", ["/admin", "/admin/products", "/admin/auctions", "/admin/customers", "/admin/orders", "/admin/offers", "/admin/reports", "/admin/coupons", "/admin/settings", "/admin/logs", "/admin/jobs"]),
  F("A20.2", "AI assistant", "A20", "AI Assist · Build mode", "Not in legacy", "add", "Executes admin actions (price changes, bid cancels, broadcast messages, point adjustments) — every action requires explicit human confirmation + audit log entry", ["/admin", "/admin/products", "/admin/auctions", "/admin/customers", "/admin/orders", "/admin/offers", "/admin/reports", "/admin/coupons", "/admin/settings", "/admin/logs", "/admin/jobs"]),
  F("A20.3", "AI assistant", "A20", "AI action audit trail", "Not in legacy", "add", "Every Build-mode action recorded in admin log A15.1 with prompt + diff + confirming admin", ["/admin/logs"]),
];

export const DECISION_LABEL: Record<Decision, string> = {
  keep: "Keep",
  remove: "Remove",
  change: "Change",
  add: "New in v2",
  skip: "Skip",
};

export const DECISION_COLOR: Record<Decision, string> = {
  keep: "bg-[color:var(--color-line-soft)] text-[color:var(--color-stone-600)] ring-1 ring-[color:var(--color-line)]",
  remove: "bg-[color:var(--color-alert)]/10 text-[color:var(--color-alert)] ring-1 ring-[color:var(--color-alert)]/30",
  change: "bg-[color:var(--color-gold)]/12 text-[color:var(--color-onyx)] ring-1 ring-[color:var(--color-gold)]/40",
  add: "bg-[color:var(--color-success)]/10 text-[color:var(--color-success)] ring-1 ring-[color:var(--color-success)]/30",
  skip: "bg-[color:var(--color-line-soft)] text-[color:var(--color-stone-400)] ring-1 ring-[color:var(--color-line)]",
};

export function getEntriesForRoute(route: string): FunctionEntry[] {
  // route may be a parameterized path like /auction/123 — normalize to /auction/[id]
  const normalized = route
    .replace(/^\/auction\/[^/]+$/, "/auction/[id]")
    .replace(/^\/admin$/, "/admin");
  return CHANGELOG.filter((e) => e.routes.includes(normalized));
}

export function getEntry(id: string): FunctionEntry | undefined {
  return CHANGELOG.find((e) => e.id === id);
}

export function totalsByDecision() {
  const t: Record<Decision, number> = { keep: 0, remove: 0, change: 0, add: 0, skip: 0 };
  for (const e of CHANGELOG) t[e.decision]++;
  return t;
}
