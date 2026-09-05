import { useState } from 'react';
import { ShieldCheck, Leaf, TestTube, Medal, CheckCircle, X } from '@phosphor-icons/react';
import './Products.css';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Premium Steel Bottle', category: 'Stainless Steel', capacity: '750ml', material: '304 Stainless Steel', colors: ['Silver', 'Black', 'Blue'], moq: 500, img: '/stainless.webp', badge: 'Bestseller' },
  { id: 2, name: 'Thermal Pro', category: 'Vacuum Insulated', capacity: '1000ml', material: '316 Stainless Steel', colors: ['Matte Black', 'White', 'Rose Gold'], moq: 200, img: '/vacuum.webp', badge: 'New' },
  { id: 3, name: 'Active Gym Shaker', category: 'Sports & Gym', capacity: '600ml', material: 'BPA-Free Tritan', colors: ['Neon Green', 'Blue', 'Pink'], moq: 1000, img: '/sports.webp', badge: '' },
  { id: 4, name: 'Copper Core', category: 'Copper Bottles', capacity: '900ml', material: 'Pure Copper', colors: ['Copper'], moq: 300, img: '/copper.webp', badge: 'Premium' },
  { id: 5, name: 'Kids Fun Sip', category: 'Kids Bottles', capacity: '400ml', material: 'Food Grade Plastic', colors: ['Yellow', 'Red', 'Purple'], moq: 1000, img: '/kids.webp', badge: '' },
  { id: 6, name: 'Corporate Elegance', category: 'Corporate Gifts', capacity: '500ml', material: 'Stainless Steel & Bamboo', colors: ['Wood', 'Silver'], moq: 100, img: '/corporate.webp', badge: 'Popular' },
];

const CATEGORIES = ['All', 'Stainless Steel', 'Vacuum Insulated', 'Sports & Gym', 'Copper Bottles', 'Kids Bottles', 'Corporate Gifts'];

const FAQS = [
  { q: 'What is the minimum order quantity (MOQ)?', a: 'Our MOQ varies by product. Corporate gifting items start from 100 units, stainless steel bottles from 500 units, and sports bottles from 1000 units.' },
  { q: 'Can I get custom colors and branding?', a: 'Yes! We offer laser engraving, silk screen printing, and UV digital printing. Custom Pantone colors are available for orders above 500 units.' },
  { q: 'Are your materials food-safe and BPA-free?', a: 'Absolutely. We use only food-grade materials: 304/316 stainless steel, pure copper, and BPA-free Tritan plastic. All products are certified safe.' },
  { q: 'How long does production take?', a: 'Standard production lead time is 15–25 working days after artwork approval. For large OEM orders, a production schedule is agreed upon upfront.' },
  { q: 'Do you ship internationally?', a: 'Yes, we export to 20+ countries. We handle customs documentation and can ship FOB, CIF, or DDP based on your requirement.' },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const filteredProducts = activeCategory === 'All'
    ? MOCK_PRODUCTS
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="products-page">
      {/* Page Hero */}
      <div className="products-hero">
        <div className="container">
          <h1>Our Product Range</h1>
          <p>Explore 100+ premium hydration solutions. Every product is customizable, food-grade certified, and available for bulk order backed by our ISO 9001 quality guarantee.</p>
        </div>
      </div>

      {/* Quality Badges */}
      <div className="quality-bar">
        <div className="container quality-bar-inner">
          <div className="quality-item">
            <ShieldCheck size={24} color="var(--color-secondary)" weight="fill" />
            <span>ISO 9001 Certified</span>
          </div>
          <div className="quality-item">
            <Leaf size={24} color="var(--color-secondary)" weight="fill" />
            <span>BPA-Free Materials</span>
          </div>
          <div className="quality-item">
            <TestTube size={24} color="var(--color-secondary)" weight="fill" />
            <span>Food-Grade Certified</span>
          </div>
          <div className="quality-item">
            <Medal size={24} color="var(--color-secondary)" weight="fill" />
            <span>10M+ Bottles Delivered</span>
          </div>
          <div className="quality-item">
            <CheckCircle size={24} color="var(--color-secondary)" weight="fill" />
            <span>100% Quality Checked</span>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Browse Our Catalogue</h2>
            <p>Filter by category to find the perfect product for your needs.</p>
          </div>
          <div className="filters">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card card">
                <div className="product-img">
                  <img src={product.img} alt={product.name} />
                  {product.badge && <span className="product-badge">{product.badge}</span>}
                </div>
                <div className="product-details">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <div className="product-specs">
                    <p><strong>Capacity:</strong> {product.capacity}</p>
                    <p><strong>Material:</strong> {product.material}</p>
                    <p><strong>Min. Order:</strong> {product.moq} units</p>
                  </div>

                  <button 
                    className="btn btn-primary w-full"
                    onClick={() => {
                      setSelectedProduct(null);
                      setIsSubmitted(false);
                      setIsModalOpen(true);
                    }}
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Quality Process */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Quality Control Process</h2>
            <p>Every bottle goes through a rigorous 4-step quality assurance process before it reaches you.</p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <h4>Raw Material Inspection</h4>
              <p>All raw materials stainless steel, copper, plastics are lab-tested for food safety and purity before entering production.</p>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">02</div>
              <h4>In-Process Quality Checks</h4>
              <p>Our QC team inspects each batch at critical production stages including forming, welding, and surface treatment.</p>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">03</div>
              <h4>Leak & Thermal Testing</h4>
              <p>Every bottle is pressure-tested for zero leakage. Insulated bottles undergo 24-hour thermal retention verification.</p>
            </div>
            <div className="process-connector"></div>
            <div className="process-step">
              <div className="step-number">04</div>
              <h4>Final Inspection & Packaging</h4>
              <p>A full visual and dimensional inspection is performed before packing. Custom branding is verified against your approved artwork.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container faq-container">
          <div className="section-header text-center">
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know before placing your bulk order.</p>
          </div>
          <div className="faq-list">
            {FAQS.map((faq, i) => (
              <div key={i} className={`faq-item ${openFaq === i ? 'open' : ''}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="faq-question">
                  <span>{faq.q}</span>
                  <span className="faq-icon">{openFaq === i ? '−' : '+'}</span>
                </div>
                {openFaq === i && <p className="faq-answer">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Quote Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsModalOpen(false)}>
              <X size={24} />
            </button>
            
            {isSubmitted ? (
              <div className="text-center" style={{ padding: '40px 0' }}>
                <CheckCircle size={64} color="var(--color-secondary)" weight="fill" style={{ margin: '0 auto 16px' }} />
                <h2 style={{ color: 'var(--color-secondary)' }}>Request Sent!</h2>
                <p>Thank you for requesting a quote! We have received your requirements and our team will get back to you shortly.</p>
                <button className="btn btn-primary" onClick={() => setIsModalOpen(false)} style={{ marginTop: '20px' }}>
                  Close
                </button>
              </div>
            ) : (
              <>
                <h2>Request a Quote</h2>
                <p>Fill out the form below and we will get back to you.</p>
                <iframe name="hidden_iframe" id="hidden_iframe" style={{ display: 'none' }} onLoad={() => {
                  if (isSubmitting) {
                    setIsSubmitting(false);
                    setIsSubmitted(true);
                  }
                }}></iframe>
                <form 
                  action="https://formsubmit.co/ananyasahu1606@gmail.com" 
                  method="POST" 
                  target="hidden_iframe"
                  onSubmit={() => {
                    setIsSubmitting(true);
                  }}
                >
                  <input type="hidden" name="_captcha" value="false" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="hidden" name="_autoresponse" value="Thank you for requesting a quote! We have received your requirements and our team will get back to you shortly." />
                  <input type="hidden" name="_subject" value={`New Quote Request: ${selectedProduct ? selectedProduct.name : 'General Inquiry'}`} />
                  <div className="form-group" style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label>Name</label>
                      <input type="text" name="name" required placeholder="Enter your full name" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <label>Email</label>
                      <input type="email" name="email" required placeholder="Enter your email address" />
                    </div>
                  </div>

                  <div className="form-group" style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label>Product</label>
                      <select 
                        name="product_name" 
                        value={selectedProduct ? selectedProduct.name : ''}
                        onChange={(e) => {
                          const product = MOCK_PRODUCTS.find(p => p.name === e.target.value);
                          if (product) setSelectedProduct(product);
                        }}
                        required
                      >
                        <option value="" disabled>Select a product</option>
                        {MOCK_PRODUCTS.map(p => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </select>
                    </div>
                    <div style={{ flex: 1 }}>
                      <label>Category</label>
                      <select 
                        name="product_category" 
                        value={selectedProduct ? selectedProduct.category : ''}
                        onChange={(e) => {
                          if (selectedProduct) {
                            setSelectedProduct({ ...selectedProduct, category: e.target.value });
                          }
                        }}
                        required
                      >
                        <option value="" disabled>Select a category</option>
                        {CATEGORIES.filter(c => c !== 'All').map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group" style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <label>Capacity</label>
                      <select 
                        name="capacity" 
                        required 
                        defaultValue={selectedProduct ? selectedProduct.capacity : ''}
                      >
                        <option value="" disabled>Select capacity</option>
                        <option value="100ml">100 ml</option>
                        <option value="250ml">250 ml</option>
                        <option value="400ml">400 ml</option>
                        <option value="500ml">500 ml</option>
                        <option value="600ml">600 ml</option>
                        <option value="750ml">750 ml</option>
                        <option value="900ml">900 ml</option>
                        <option value="1000ml">1000 ml</option>
                      </select>
                    </div>
                    <div style={{ flex: 1 }}>
                      <label>Order Quantity</label>
                      <input 
                        key={selectedProduct ? selectedProduct.id : 'default-qty'}
                        type="number" 
                        name="quantity" 
                        required 
                        min={selectedProduct ? selectedProduct.moq : 1} 
                        defaultValue={selectedProduct ? selectedProduct.moq : 1}
                      />
                      {selectedProduct && <small style={{ color: 'var(--color-text-light)', fontSize: '0.8rem', marginTop: '4px', display: 'block' }}>Min: {selectedProduct.moq} units</small>}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Additional Requirements</label>
                    <textarea 
                      name="requirements" 
                      required 
                      placeholder="Please describe any customization, branding, or specific needs."
                      rows={3}
                    ></textarea>
                  </div>
                  
                  <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending Request...' : 'Submit Request'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
