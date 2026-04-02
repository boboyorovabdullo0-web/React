import React, { Component } from "react";
import logo1 from "../src/image/🗻 Simple.png";


const imageFit = "absolute inset-0 h-full w-full object-cover";

class GridLandingPage extends Component {
  renderFeature(iconBg, symbol, title, desc) {
    return (
      <div className="group rounded-[24px] border border-white/60 bg-white/80 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(111,92,243,0.14)]">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full text-xl font-bold text-white shadow-md ${iconBg}`}
        >
          {symbol}
        </div>
        <h3 className="mt-4 text-[20px] font-extrabold text-[#2f343b]">{title}</h3>
        <p className="mt-2 text-[15px] leading-7 text-[#666b72]">{desc}</p>
        <button className="mt-4 rounded-full border border-[#d8d0ff] bg-white px-5 py-2 text-[14px] font-semibold text-[#6f5cf3] transition hover:bg-[#f6f3ff]">
          Learn more
        </button>
      </div>
    );
  }

  renderPlan({ accent, label, price, suffix, features, cta, highlighted, badge, note }) {
    return (
      <div
        className={[
          "relative flex min-h-[500px] flex-col rounded-[28px] p-6 md:p-8 transition duration-300",
          highlighted
            ? "border border-[#e8e2ff] bg-white shadow-[0_22px_55px_rgba(111,92,243,0.16)]"
            : "border border-[#ece8e8] bg-white/70 shadow-[0_10px_30px_rgba(0,0,0,0.04)]",
        ].join(" ")}
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="text-[13px] font-bold" style={{ color: accent }}>
            {note || label}
          </div>
          {badge ? (
            <span className="rounded-full border border-[#bfb2ff] px-3 py-1 text-[10px] font-black tracking-[0.18em] text-[#2f343b]">
              {badge}
            </span>
          ) : null}
        </div>

        <div className="flex items-end gap-2 text-[#2f343b]">
          <span className="text-[48px] font-extrabold leading-none">{price}</span>
          <span className="mb-1 text-[12px] font-black uppercase tracking-[0.22em] text-[#50545c]">
            {suffix}
          </span>
        </div>

        <div className="mt-8 space-y-4">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-3 text-[15px] text-[#555b62]">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-black"
                style={{ backgroundColor: `${accent}22`, color: accent }}
              >
                ✓
              </span>
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-8">
          <button
            className={[
              "w-full rounded-[16px] px-6 py-4 text-[18px] font-bold transition",
              highlighted
                ? "bg-[#6f5cf3] text-white shadow-[0_16px_30px_rgba(111,92,243,0.22)] hover:opacity-90"
                : "border border-[#d9d9df] bg-white text-[#6f5cf3] hover:bg-[#f7f5ff]",
            ].join(" ")}
          >
            {cta}
          </button>
        </div>
      </div>
    );
  }

  renderImageCard(className, children) {
    return (
      <div className={`relative overflow-hidden rounded-[22px] border border-white/50 shadow-[0_10px_30px_rgba(0,0,0,0.06)] ${className}`}>
        {children}
      </div>
    );
  }

  renderUserImage(src, alt, label, extraClass = "") {
    if (src) {
      return <img src={src} alt={alt} className={`${imageFit} ${extraClass}`} />;
    }

    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/5 text-sm font-semibold text-white/90">
        {label}
      </div>
    );
  }

  render() {
    const {
      mainImage,
      leftCardImage,
      blueShoeImage,
      orangeCardImage,
      pinkCardImage,
      windowCardImage,
    } = this.props;

    return (
      <div className="min-h-screen bg-[#efefef] p-2 sm:p-4 md:p-6">
        <div className="mx-auto w-full max-w-[1320px] overflow-hidden rounded-[28px] border border-[#ddd7d7] bg-[#f6f5f3] shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
          <div className="relative overflow-hidden">
            <div className="absolute right-[-120px] top-[70px] hidden h-[430px] w-[560px] rotate-45 rounded-[100px] bg-[#f3e8c8] lg:block" />

            <div className="absolute right-[18px] top-[84px] hidden grid-cols-4 gap-3 opacity-90 lg:grid">
              {Array.from({ length: 24 }).map((_, i) => (
                <div key={i} className="h-8 w-8 rounded-full bg-[#efb64e] scale-[0.28]" />
              ))}
            </div>

            <header className="relative z-20 flex flex-col gap-4 border-b border-[#e2dddd] bg-[#f7f7f6]/95 px-5 py-5 backdrop-blur-sm md:flex-row md:items-center md:justify-between md:px-8 md:py-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-8 w-8 rounded-md border-2 border-[#6f5cf3]">
                    <div className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-[#6f5cf3]" />
                    <div className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 bg-[#6f5cf3]" />
                  </div>
                  <span className="text-[22px] font-extrabold text-[#2d3239]">Grid</span>
                </div>

                <button className="rounded-full border border-[#d7d0fb] bg-white px-4 py-2 text-sm font-semibold text-[#6f5cf3] md:hidden">
                  Menu
                </button>
              </div>

              <nav className="hidden flex-wrap items-center justify-center gap-6 text-[15px] font-medium text-[#5d5d67] md:flex lg:gap-8">
                <a href="#" className="hover:text-black">How it works</a>
                <span className="text-[#efb64e]">•</span>
                <a href="#" className="text-[#6f5cf3] hover:text-black">Who we are</a>
                <span className="text-[#efb64e]">•</span>
                <a href="#" className="text-[#6f5cf3] hover:text-black">What we do</a>
                <span className="text-[#efb64e]">•</span>
                <a href="#" className="text-[#6f5cf3] hover:text-black">Contact us</a>
              </nav>

              <button className="hidden rounded-full bg-[#6f5cf3] px-8 py-3 text-[16px] font-semibold text-white shadow-[0_10px_24px_rgba(111,92,243,0.22)] transition hover:opacity-90 md:block">
                Sign In
              </button>
            </header>

            <main className="relative z-10 px-4 pb-10 pt-8 sm:px-6 md:px-8 md:pb-14 md:pt-10">
              <section className="text-center">
                <h1 className="text-[38px] font-extrabold leading-[1.02] tracking-[-0.05em] text-[#2b3037] sm:text-[52px] md:text-[68px]">
                  Combine{" "}
                  <span className="relative inline-block text-[#dd3c35]">
                    <span className="relative z-10">fine</span>
                    <span className="absolute bottom-[8px] left-[-8px] right-[-8px] z-0 h-[26px] rounded-full bg-[#67e3ca]" />
                  </span>{" "}
                  images
                </h1>
                <h2 className="mt-2 text-[28px] font-extrabold leading-tight tracking-[-0.04em] text-[#2b3037] sm:text-[34px] md:text-[44px]">
                  To represent a product
                </h2>
              </section>

              <section className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="flex flex-col gap-5 lg:col-span-3">
                  <p className="max-w-[220px] text-[15px] leading-8 text-[#626871]">
                    Use mixed grid with imagery, replace with your own photos and descriptions
                  </p>

                  {this.renderImageCard("h-[285px] bg-black", (
                    <>
                      {this.renderUserImage(leftCardImage, "left card", "Your left image")}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-black/60" />
                      <div className="absolute inset-x-0 top-0 z-10 p-4 text-center text-white">
                        <p className="text-[20px] font-bold leading-7">We aimed to deliver HQ templates for Figma</p>
                        <p className="mt-2 text-[13px] text-white/75">Used by 123 people</p>
                      </div>
                    </>
                  ))}

                  <button className="w-full rounded-full bg-[#6f5cf3] px-6 py-5 text-[22px] font-semibold text-white shadow-[0_16px_32px_rgba(111,92,243,0.22)] transition hover:opacity-90">
                    Learn more
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-9">
                  {this.renderImageCard("h-[250px] bg-gradient-to-br from-[#c7b5ec] via-[#e9defb] to-[#bfaedc] sm:col-span-2 lg:col-span-5", (
                    <>
                      {this.renderUserImage(logo1, "main card", "Your main image")}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-white/10" />
                      <div className="absolute bottom-4 left-6 z-10 text-[24px] font-extrabold text-white [text-shadow:0_2px_3px_rgba(0,0,0,0.45)]">
                        
                      </div>
                    </>
                  ))}

                  <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-4">
                    <p className="max-w-[260px] pt-2 text-[16px] leading-8 text-[#626871] md:pt-10">
                      This is multipurpose grid, it fits for portfolio, services or agency web site
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      {this.renderImageCard("h-[135px] bg-[#e8e6e1]", (
                        <div className="absolute inset-0 flex items-center justify-center text-[86px] font-black text-[#cfcfcf] [text-shadow:0_2px_0_rgba(255,255,255,0.7)]">
                          A
                        </div>
                      ))}

                      {this.renderImageCard("h-[135px] bg-[#2588ef]", (
                        <>
                          {this.renderUserImage(blueShoeImage, "blue card", "Your image")}
                        </>
                      ))}
                    </div>
                  </div>

                  {this.renderImageCard("h-[180px] bg-gradient-to-br from-[#f2d14d] to-[#d56d2b] lg:col-span-3", (
                    <>
                      {this.renderUserImage(orangeCardImage, "orange card", "Your image")}
                    </>
                  ))}

                  {this.renderImageCard("h-[220px] bg-gradient-to-br from-[#f7b6d2] via-[#f08db8] to-[#d67cc5] lg:col-span-4", (
                    <>
                      {this.renderUserImage(pinkCardImage, "pink card", "Your image")}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                      <div className="absolute left-[24px] top-[14px] z-10 text-[24px] font-extrabold text-white [text-shadow:0_2px_3px_rgba(0,0,0,0.45)]">See my goal?</div>
                    </>
                  ))}

                  {this.renderImageCard("h-[134px] bg-[#6f7780] lg:col-span-2", (
                    <>
                      {this.renderUserImage(windowCardImage, "window card", "Your image")}
                    </>
                  ))}
                </div>
              </section>

              <section className="mt-24 px-1 sm:px-4">
                <div className="max-w-[780px]">
                  <h2 className="text-[26px] font-extrabold text-[#2f343b] sm:text-[30px]">
                    Delivering good designs since 1954 🚚💨
                  </h2>
                  <p className="mt-4 max-w-[720px] text-[17px] leading-8 text-[#666b72]">
                    We’re the first multi-purpose design kit solutions for businesses. We help you bridge gaps between your layouts, templates and developers to empower all involved.
                  </p>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                  {this.renderFeature("bg-[#e24597]", "☎", "Support", "Delivering faster and more personalized support with shared screens and cool design systems for Figma")}
                  {this.renderFeature("bg-[#1880e7]", "◔", "Sales growth", "Identify qualified customers with easy-to-use live chat messaging and AI-based Sales Bot")}
                  {this.renderFeature("bg-[#6f5cf3]", "⚡", "Components-driven", "Delivering faster and more personalized support with shared screens and cool design systems for Figma")}
                  {this.renderFeature("bg-[#07b98d]", "👍", "Swap the icon", "You can toggle to any icon within Instances and customize outlined stroke to more bolder or lighter")}
                </div>
              </section>

              <section className="mt-24 px-1 pb-8 text-center sm:px-4">
                <h2 className="text-[42px] font-extrabold leading-none tracking-[-0.05em] text-[#2f343b] sm:text-[56px] md:text-[68px]">
                  Affordable pricing
                </h2>
                <div className="mt-6 text-[18px] font-extrabold text-[#b2b2b2]">
                  Bill me <span className="text-[#6f5cf3] underline underline-offset-4">monthly</span> <span className="text-[#efb64e]">•</span> yearly
                </div>

                <div className="mt-12 grid grid-cols-1 gap-8 text-left lg:grid-cols-3">
                  {this.renderPlan({
                    accent: "#9da3ac",
                    note: "Starter plan",
                    price: "Free",
                    suffix: "/ FOREVER",
                    features: [
                      "Components-driven system",
                      "Sales-boosting landing pages",
                      "Awesome Feather icons pack",
                    ],
                    cta: "Try for free",
                    highlighted: false,
                  })}

                  {this.renderPlan({
                    accent: "#6f5cf3",
                    label: "👤 Individual",
                    price: "$24",
                    suffix: "/ MONTH",
                    features: [
                      "Components-driven system",
                      "Sales-boosting landing pages",
                      "Awesome Feather icons pack",
                      "Themed into 3 different styles",
                      "Will help to learn Figma",
                    ],
                    cta: "Regular license",
                    highlighted: true,
                    badge: "BEST!",
                  })}

                  {this.renderPlan({
                    accent: "#57cdb4",
                    label: "👥 Corporate",
                    price: "$12",
                    suffix: "/ EDITOR",
                    features: [
                      "Components-driven system",
                      "Sales-boosting landing pages",
                      "Awesome Feather icons pack",
                      "Themed into 3 different styles",
                    ],
                    cta: "Extended license",
                    highlighted: false,
                  })}
                </div>
              </section>

              <section className="relative mt-16 overflow-hidden px-0 pb-0 pt-12 sm:mt-20">
                <div className="absolute inset-x-0 bottom-0 h-[120px] bg-[#f1de97] [clip-path:ellipse(72%_100%_at_50%_100%)] md:h-[150px]" />

                <div className="relative z-10 rounded-t-[42px] bg-[#faf9f7] px-5 pb-24 pt-10 md:px-10 lg:px-14">
                  <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
                    <div>
                      <p className="text-[12px] font-black uppercase tracking-[0.28em] text-[#a9a9a9]">Follow us</p>
                      <div className="mt-5 flex items-center gap-5 text-[#6f5cf3]">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f0d77d] text-[20px] font-bold text-[#6f5cf3]">f</div>
                        <div className="text-[24px] font-bold">in</div>
                        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#6f5cf3] text-[14px] font-bold">#</div>
                        <div className="text-[24px] font-bold">~</div>
                      </div>

                      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
                        <div>
                          <p className="mb-4 text-[12px] font-black uppercase tracking-[0.28em] text-[#a9a9a9]">Information</p>
                          <div className="space-y-4 text-[16px] text-[#4f555b]">
                            <div>About Fapster app</div>
                            <div>Get in Touch</div>
                            <div>Things We Like</div>
                          </div>
                        </div>
                        <div className="space-y-4 pt-0 text-[16px] text-[#4f555b] sm:pt-9">
                          <div className="underline underline-offset-2">Onhovered / Active</div>
                          <div>Privacy Policy</div>
                          <div>Terms of Service</div>
                        </div>
                        <div className="space-y-4 pt-0 text-[16px] text-[#4f555b] sm:pt-9">
                          <div>We are hiring!</div>
                          <div>Resources</div>
                          <div className="flex items-center gap-3 font-semibold text-[#6f5cf3]">
                            <span className="text-[20px]">☎</span>
                            <span>+992 900 00 00 00</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-[12px] font-black uppercase tracking-[0.28em] text-[#a9a9a9]">Follow us</p>
                      <div className="mt-4 break-all text-[32px] font-extrabold text-[#6f5cf3] sm:text-[40px]">
                        hello@fapsterapp.com
                      </div>

                      <p className="mt-10 text-[12px] font-black uppercase tracking-[0.28em] text-[#a9a9a9]">Keep in touch</p>
                      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="flex h-14 items-center justify-between rounded-[16px] bg-[#ededed] px-4 text-[18px] text-[#7a7a7a] shadow-inner">
                          <span>Your name</span>
                          <span>◌</span>
                        </div>
                        <div className="flex h-14 items-center justify-between rounded-[16px] bg-[#ededed] px-4 text-[18px] text-[#7a7a7a] shadow-inner">
                          <span>E-mail</span>
                          <span>✉</span>
                        </div>
                      </div>

                      <div className="mt-5 flex flex-col gap-4 sm:flex-row">
                        <div className="flex min-h-[92px] flex-1 items-start justify-between rounded-[18px] border border-[#d4cbff] bg-[#f3f0ff] px-4 py-4 text-[18px] font-semibold text-[#6f5cf3]">
                          <span>Leave your message</span>
                          <span className="text-[20px]">✎</span>
                        </div>
                        <button className="h-[92px] rounded-[18px] bg-[#6f5cf3] px-10 text-[30px] font-extrabold text-white shadow-[0_18px_30px_rgba(111,92,243,0.22)] transition hover:opacity-90 sm:min-w-[170px]">
                          SEND
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </main>
          </div>
        </div>
      </div>
    );
  }
}

export default GridLandingPage;
