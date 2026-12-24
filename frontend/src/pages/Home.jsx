import React, { useEffect, useState } from "react";
import catalog from "../assets/catalog-snapshot.json";
import { api } from "../api/api";
import ProductCard from "../components/ProductCard";
import useCategories from "../hooks/useCategories";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setBrand, setCategory } from "../store/features/filters/filterSlice";
import {
	HiArrowUpRight,
	HiArrowLeft,
	HiArrowRight,
} from "react-icons/hi2";
import audio from "../assets/hero-audio.png";
import laptop from "../assets/hero-laptop.png";
import graphics from "../assets/hero-gpu.png";
import phones from "../assets/hero-phone.png";
import { getGearImage, useGearImageFallback } from "../utils/gearImages";
import "./HomeHero.css";

const slides = [
	{
		category: "Laptops", img: laptop, alt: "Open graphite laptop with a silver and lime display",
		title: "Your desk.", lead: "Your ", accent: "studio.", end: "Anywhere.",
		desc: "Compare lightweight laptops for commuting with larger displays for editing and design.",
	},
	{
		category: "Computer Components", img: graphics, alt: "Dual-fan graphics card",
		title: "Build a PC", lead: "for ", accent: "the way", end: "you play.",
		desc: "Explore graphics cards and desktop hardware for your next gaming build.",
	},
	{
		category: "Smartphones", img: phones, alt: "Graphite smartphones shown from the front and back",
		title: "A camera", lead: "in ", accent: "your", end: "pocket.",
		desc: "Compare iPhone and Galaxy models for everyday photos, video and apps.",
	},
	{
		category: "Headphones", img: audio, alt: "Black over-ear headphones",
		title: "Less noise.", lead: "More ", accent: "of your", end: "music.",
		desc: "Explore wireless over-ear headphones from Apple and Beats for your commute or desk.",
	},
];

export default function Home() {
	const [products, setProducts] = useState(import.meta.env.PROD ? catalog.products : []);
	const [activeSlide, setActiveSlide] = useState(0);
	const { categories } = useCategories();
	const navigate = useNavigate();
	const dispatch = useDispatch();
	const brands = [...new Set(products.map((product) => product.brand).filter(Boolean))].slice(0, 6);
	useEffect(() => {
		const fetchProducts = async () => {
			try {
				const res = await api.get("/products");
				if (Array.isArray(res.data)) setProducts(res.data);
			} catch (err) {
				console.error("Error fetching trending products:", err);
			}
		};
		fetchProducts();
	}, []);

	const slide = slides[activeSlide];
	const changeSlide = (step) => setActiveSlide(index => (index + step + slides.length) % slides.length);

	return (
		<div className="home-page">
			<section className="sound-hero" aria-label="Featured gear">
				<div className="sound-stage">
					<div className="sound-copy" aria-live="polite">
						<h1>{slide.title}<br />{slide.lead}<span>{slide.accent}<br />{slide.end}</span></h1>
						<p>{slide.desc}</p>
						<button type="button" onClick={() => {
							dispatch(setCategory([slide.category]));
							navigate("/products");
						}}>

							<span>Shop {slide.category === "Computer Components" ? "PC parts" : slide.category.toLowerCase()}</span>
							<HiArrowUpRight aria-hidden="true" />
						</button>
					</div>
					<img key={slide.img} className="sound-cutout"
						src={slide.img} alt={slide.alt} fetchPriority="high" />
					<div className="sound-controls">
						<button type="button" aria-label="Previous featured category" onClick={() => changeSlide(-1)}><HiArrowLeft /></button>
						<button type="button" aria-label="Next featured category" onClick={() => changeSlide(1)}><HiArrowRight /></button>
					</div>
				</div>
			</section>
			<section id="explore-categories" className="home-section page-wrap"><div className="section-intro"><div><div className="eyebrow">Browse by interest</div><h2 className="page-heading">Find your corner.</h2></div><p className="page-lede">A thoughtful edit of everyday essentials and enduring favorites.</p></div><div className="category-editorial-grid">{categories.slice(0,3).map((cat,idx)=>{const categoryName=cat.category||cat.name;const isAudioCategory=/headphone|headset|audio|earbud|speaker/i.test(categoryName);const image=isAudioCategory?getGearImage(categoryName):cat.products?.[0]?.image||products.find(p=>p.category===categoryName)?.image||products[idx]?.image||getGearImage(categoryName);return <button key={cat.id ?? idx} className={`category-editorial category-editorial-${idx+1}`} onClick={()=>{dispatch(setCategory([categoryName]));navigate("/products");}}><img src={image} alt={categoryName} onError={(event)=>useGearImageFallback(event,categoryName)}/><span className="category-number">0{idx+1} / CATEGORY</span><span className="category-title">{categoryName}</span><span className="category-subtitle">{cat.products?.[0]?.title||"Explore the edit"}</span><span className="category-arrow" aria-hidden="true">↗</span></button>})}</div></section>
			<section className="home-section page-wrap"><div className="section-intro"><div><div className="eyebrow">Worth a closer look</div><h2 className="page-heading">Popular right now.</h2></div><button className="button-outline" onClick={()=>navigate("/products")}>View all products ↗</button></div><div className="product-grid">{products.slice(0,4).map(product=><ProductCard key={product.productId} {...product}/>)}</div></section>
			{brands.length > 0 && <section className="brand-strip">
				<div className="brand-strip-heading">
					<div className="eyebrow">The makers behind the gear</div>
					<h2>Shop by brand</h2>
				</div>
				<div className="brand-list">
					{brands.map((brand) => (
							<button key={brand} type="button" onClick={() => {
								dispatch(setBrand([brand]));
								navigate("/products");
							}}>
								{brand}
							</button>
						))}
				</div>
			</section>}

		</div>
	);
}
