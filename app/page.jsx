"use client";
import React from 'react';

export default function Page() {
  const [scrolled, setScrolled] = React.useState(false);
  
  const [formData, setFormData] = React.useState({"name": "", "email": "", "phone": "", "product_interest": "", "quantity": "", "message": ""});
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState(null);

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const { submitForm } = await import('../lib/supabase');
      await submitForm(formData);
      setSubmitStatus('success');
      setFormData({"name": "", "email": "", "phone": "", "product_interest": "", "quantity": "", "message": ""});
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };
  
  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <div className="min-h-screen">
      <nav className={`fixed top-0 w-full backdrop-blur-lg z-50 border-b transition-all ${scrolled ? 'py-3' : 'py-4'}`} style={{borderColor: '#334155', background: '#0f172aee'}}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold" style={{color: '#6366f1'}}>
            mobile store
          </h1>
          <button className="px-6 py-2 rounded-lg font-semibold" style={{background: '#6366f1'}}>
            Get Started
          </button>
        </div>
      </nav>

      <main className="pt-20">
        
        <section className="text-center py-32 px-6">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">Upgrade Your Mobile Experience Today 📱</h1>
          <p className="text-2xl opacity-90 mb-10 max-w-3xl mx-auto">Shop the latest phones & accessories with exclusive discounts, fast delivery, and hassle-free returns.</p>
          <div className="flex gap-4 justify-center">
            <button className="px-10 py-4 text-xl font-bold rounded-xl" style={{{background: '#6366f1'}}}>
              Shop Now
            </button>
            <button className="px-10 py-4 text-xl font-semibold rounded-xl border-2" style={{{borderColor: '#334155'}}}>
              Explore Accessories
            </button>
          </div>
        </section>

        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-3">Exclusive Discounts</h3>
            <p className="opacity-80">Save big on top brands like Samsung, Apple, and OnePlus with deals updated weekly.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-2xl font-bold mb-3">Fast Delivery</h3>
            <p className="opacity-80">Get your gadgets delivered at lightning speed with real-time tracking updates.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🔄</div>
            <h3 className="text-2xl font-bold mb-3">Hassle-Free Returns</h3>
            <p className="opacity-80">Changed your mind? Enjoy worry-free returns with our customer-friendly policies.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">🛡️</div>
            <h3 className="text-2xl font-bold mb-3">Extended Warranties</h3>
            <p className="opacity-80">Secure your devices with affordable extended warranty options.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-2xl font-bold mb-3">Flexible Payments</h3>
            <p className="opacity-80">Choose from multiple payment options, including PayPal, credit cards, and buy-now-pay-later.</p>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-2xl font-bold mb-3">24/7 Support</h3>
            <p className="opacity-80">Our customer service team is here around the clock to answer your questions.</p>
          </div>
          </div>
        </section>

        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-12">Testimonials</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"I upgraded to the latest Samsung Galaxy at a price no other store could match. Delivery was fast and seamless!"</p>
            <div className="font-bold">Sarah Johnson</div>
            <div className="opacity-70">Graphic Designer</div>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"The extended warranty saved my new phone when I accidentally dropped it! Incredible service and support."</p>
            <div className="font-bold">Mark Patel</div>
            <div className="opacity-70">Freelance Developer</div>
          </div>
          <div className="rounded-xl p-8" style={{{background: '#1e293b'}}}>
            <div className="flex gap-1 mb-4">
              <span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span><span className="text-2xl" style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic">"Finding a budget-friendly phone that met my needs was so easy. Highly recommend Mobile Store!"</p>
            <div className="font-bold">Emily Roberts</div>
            <div className="opacity-70">College Student</div>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-10" style={{background: '#1e293b'}}>
            <form onSubmit={{handleSubmit}} className="space-y-6">
              
              <div>
                <label className="block mb-2 font-semibold">Full Name *</label>
                <input 
                  type="text"
                  name="name"
                  required
                  value={{formData.name}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Email Address *</label>
                <input 
                  type="email"
                  name="email"
                  required
                  value={{formData.email}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Phone Number *</label>
                <input 
                  type="tel"
                  name="phone"
                  required
                  value={{formData.phone}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Select Mobile Brand *</label>
                <select 
                  name="product_interest"
                  required
                  value={{formData.product_interest}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}>
                  <option value="">Select...</option>
                  <option value="Apple">Apple</option><option value="Samsung">Samsung</option><option value="OnePlus">OnePlus</option><option value="Xiaomi">Xiaomi</option><option value="Google">Google</option><option value="Others">Others</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 font-semibold">Quantity *</label>
                <input 
                  type="number"
                  name="quantity"
                  required
                  value={{formData.quantity}}
                  onChange={{handleFormChange}}
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Enter quantity"
                />
              </div>

              <div>
                <label className="block mb-2 font-semibold">Additional Comments</label>
                <textarea 
                  name="message"
                  
                  value={{formData.message}}
                  onChange={{handleFormChange}}
                  rows="4"
                  className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border"
                  style={{{borderColor: '#334155'}}}
                  placeholder="Add any specific requests or questions"
                ></textarea>
              </div>
              
              {{submitStatus === 'success' && (
                <div className="rounded-lg p-4 text-center font-semibold" style={{{background: '#10b981', color: 'white'}}}>
                  ✓ Message sent successfully!
                </div>
              )}}
              
              {{submitStatus === 'error' && (
                <div className="rounded-lg p-4 text-center font-semibold" style={{{background: '#ef4444', color: 'white'}}}>
                  ✗ Error sending message. Please try again.
                </div>
              )}}
              
              <button 
                type="submit" 
                disabled={{isSubmitting}}
                className="w-full rounded-lg px-8 py-4 font-bold disabled:opacity-50"
                style={{{background: '#6366f1'}}}>
                {{isSubmitting ? 'Submitting...' : 'Submit'}}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t py-8" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6 text-center opacity-70">
          <p>© 2024 mobile store • Built with AI</p>
        </div>
      </footer>
    </div>
  );
}