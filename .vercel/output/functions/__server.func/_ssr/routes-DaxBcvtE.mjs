import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Phone, c as Gauge, i as ShieldCheck, l as Disc3, o as MapPin, r as Sparkles, s as Hammer, t as Wrench, u as AlignHorizontalSpaceAround } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DaxBcvtE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var services = [
	{
		icon: Wrench,
		n: "۰۱",
		t: "جلوبندی و عقب‌بندی",
		d: "عیب‌یابی و تعمیر تخصصی خودروهای ایرانی و خارجی، با قطعه مرغوب و گارانتی کار."
	},
	{
		icon: Disc3,
		n: "۰۲",
		t: "سرویس پولوس",
		d: "تعویض گردگیر، گریس‌کاری اصولی و رفع صدا و لرزش."
	},
	{
		icon: Gauge,
		n: "۰۳",
		t: "جعبه فرمان",
		d: "رفع سفتی، خلاصی و صدا برای فرمان نرم و دقیق."
	},
	{
		icon: Hammer,
		n: "۰۴",
		t: "پرس و احیای سیبک",
		d: "اگر سیبک قابل احیا باشد، با پرس مثل نو برمی‌گردد؛ هزینه کمتر از تعویض."
	},
	{
		icon: AlignHorizontalSpaceAround,
		n: "۰۵",
		t: "زوایای چهار چرخ",
		d: "تنظیم روی جک قیچی؛ رفع کشیدن فرمان و سایش لاستیک."
	},
	{
		icon: Sparkles,
		n: "۰۶",
		t: "جوش و تراش",
		d: "جوشکاری و تراشکاری جلوبندی همان‌جا، بدون مراجعه جدا."
	}
];
function Sky() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const c = ref.current;
		if (!c) return;
		const ctx = c.getContext("2d");
		if (!ctx) return;
		const stars = Array.from({ length: 140 }, () => ({
			x: Math.random(),
			y: Math.random(),
			r: Math.random() * 1.2 + .2,
			a: Math.random() * .7 + .15,
			s: Math.random() * .4 + .05
		}));
		let raf = 0;
		const draw = (t) => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const w = c.clientWidth;
			const h = c.clientHeight;
			if (c.width !== Math.floor(w * dpr) || c.height !== Math.floor(h * dpr)) {
				c.width = Math.floor(w * dpr);
				c.height = Math.floor(h * dpr);
			}
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);
			for (const star of stars) {
				const tw = .55 + Math.sin(t * .001 * star.s + star.x * 20) * .45;
				ctx.fillStyle = `rgba(232,238,246,${star.a * tw})`;
				ctx.beginPath();
				ctx.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
				ctx.fill();
			}
			raf = requestAnimationFrame(draw);
		};
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) draw(0);
		else raf = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(raf);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "sky",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", { ref })
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sky, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "orbit",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "wrap nav",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "brand",
						href: "#top",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mark",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AlignHorizontalSpaceAround, { size: 18 })
						}), "غرب تکنیک"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "nav-links",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#services",
								children: "خدمات"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#workshop",
								children: "کارگاه"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#process",
								children: "مراحل"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#faq",
								children: "پرسش‌ها"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "#contact",
								children: "تماس"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "cta",
						href: "tel:09123990558",
						children: "نوبت"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "wrap hero",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "kicker",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "داخل کارواش یاس · تهرانسر"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "display",
								children: [
									"جلوبندی‌سازی",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "با دقت مداری" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "lede",
								children: "تعمیر، احیا و تنظیم زاویه روی جک بالابر قیچی. کارگاه غرب تکنیک برای وقتی که فرمان می‌کشد، صدا می‌آید، یا سیبک را نمی‌خواهید بی‌دلیل عوض کنید."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "cta",
									href: "tel:09123990558",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { size: 16 }), "\xA0رضا ۰۹۱۲ ۳۹۹ ۰۵۵۸"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "ghost",
									href: "https://wa.me/989123990558",
									children: "واتساپ"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "meta-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chip",
										children: "جک قیچی"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chip",
										children: "پرس سیبک"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chip",
										children: "گارانتی کار"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chip",
										children: "ایرانی و خارجی"
									})
								]
							})
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "frame",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/hero.jpg",
								alt: "خودرو روی جک قیچی در کارگاه غرب تکنیک"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hud-dot",
								children: "LIVE · قیچی"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "تنظیم زاویه با دید کامل" })] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "wrap section",
						id: "services",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "kicker",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "خدمات"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "همان‌جا که ماشین بالا می‌رود، کار تمام می‌شود" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "sub",
								children: "شش کار اصلی کارگاه. بدون شعار اضافه، با ابزار واقعی."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "grid-3",
								children: services.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "card",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "ico",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { size: 18 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "num",
											children: s.n
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: s.t }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: s.d })
									]
								}, s.n))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "wrap section",
						id: "workshop",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "split",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/align.jpg",
								alt: "هد تنظیم زاویه روی چرخ"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "kicker",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "کارگاه"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "تجهیزات واقعی، نه عکس استوک" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "sub",
									children: "جک بالابر قیچی، دستگاه پرس سیبک، جوش و تراش، و تنظیم زاویه چهار چرخ داخل کارواش یاس. همه در یک مکان."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid-2 pair",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 18 }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "گارانتی کار" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "کاری که انجام می‌شود با توضیح و گارانتی تحویل داده می‌شود." })
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
										className: "card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 18 }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "یک آدرس" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "تهرانسر، بلوار یاس، داخل کارواش یاس. تابلو: جلوبندی‌سازی غرب تکنیک." })
										]
									})]
								})
							] })]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "wrap section",
						id: "process",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "split",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "kicker",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "مسیر"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "از تماس تا تحویل" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "steps",
									children: [
										[
											"۰۱",
											"تماس",
											"زنگ یا واتساپ؛ نوبت هماهنگ می‌شود."
										],
										[
											"۰۲",
											"عیب‌یابی",
											"ماشین روی جک می‌رود. صدا، لقی و زاویه سنجیده می‌شود."
										],
										[
											"۰۳",
											"تعمیر یا احیا",
											"قطعه تعمیر، پرس یا در صورت لزوم تعویض می‌شود."
										],
										[
											"۰۴",
											"تحویل",
											"زاویه تنظیم می‌شود و کار انجام‌شده توضیح داده می‌شود."
										]
									].map(([n, t, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "step",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "badge",
											children: n
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: t }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: d })] })]
									}, n))
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/media/floor.jpg",
								alt: "هندسه تنظیم روی کف کارگاه"
							})]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "wrap section",
						id: "faq",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "kicker",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "قبل از آمدن"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "چهار سؤال پرتکرار" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "faq",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
										open: true,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "خودروی ایرانی و خارجی هر دو قبول می‌کنید؟" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "بله. جلوبندی و عقب‌بندی هر دو در همین کارگاه انجام می‌شود." })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "سیبک را عوض می‌کنید یا پرس؟" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "اگر قابل احیا باشد با پرس برمی‌گردد و هزینه خیلی کمتر است. اگر نباشد، تعویض می‌شود." })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "تنظیم فرمان هم دارید؟" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "بله. زوایای چهار چرخ روی جک قیچی تنظیم می‌شود." })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", { children: "آدرس دقیق؟" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "تهران، تهرانسر، بلوار یاس، داخل کارواش یاس." })] })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "wrap section",
						id: "contact",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "kicker",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), "تماس"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "نوبت یا مشاوره" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "contact-grid",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "phone",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "رضا" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "هماهنگی نوبت" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "tel:09123990558",
										children: "۰۹۱۲ ۳۹۹ ۰۵۵۸"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "phone",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "فرشاد" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "مشاوره کار" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "tel:09372418063",
										children: "۰۹۳۷ ۲۴۱ ۸۰۶۳"
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "actions",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "cta",
										href: "https://wa.me/989123990558",
										children: "واتساپ رضا"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "ghost",
										href: "https://wa.me/989372418063",
										children: "واتساپ فرشاد"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "ghost",
										href: "https://www.google.com/maps?q=35.687111,51.258806",
										children: "نقشه"
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "wrap foot",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "غرب تکنیک · جلوبندی‌سازی تهرانسر" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "بلوار یاس · داخل کارواش یاس" })]
			})
		]
	});
}
//#endregion
export { Home as component };
