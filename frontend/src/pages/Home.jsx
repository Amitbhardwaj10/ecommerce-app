import React, { useEffect, useState } from "react";
import catalog from "../assets/catalog-snapshot.json";
import { api } from "../api/api";
import ProductCard from "../components/ProductCard";
import useCategories from "../hooks/useCategories";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearFilters, setBrand, setCategory } from "../store/features/filters/filterSlice";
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
import "./HomeSections.css";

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

	const audioCategories = ["Headphones", "Earbuds", "Speakers"].filter(name =>
		categories.some(category => (category.category || category.name) === name)
	);
	const featuredProducts = [...new Map(products.map(product => [product.categoryName || product.productId, product])).values()].slice(0, 4);
	const openCatalog = (filter) => {
		dispatch(clearFilters());
		if (filter) dispatch(filter);
		navigate("/products");
	};

	const slide = slides[activeSlide];
	const changeSlide = (step) => setActiveSlide(index => (index + step + slides.length) % slides.length);

	return (
		<div className="home-page">
			<section className="sound-hero" aria-label="Featured gear">
				<div className="sound-stage">
					<div className="sound-copy" aria-live="polite">
						<h1>{slide.title}<br />{slide.lead}<span>{slide.accent}<br />{slide.end}</span></h1>
						<p>{slide.desc}</p>
						<button type="button" onClick={() => openCatalog(setCategory([slide.category]))}>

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
			{categories.length > 0 && (
				<section id="explore-categories" className="home-section page-wrap" aria-labelledby="featured-categories">
					<div className="section-intro">
						<h2 id="featured-categories" className="page-heading">Explore categories</h2>
					</div>
					<div className="category-editorial-grid">
						{categories.slice(0, 3).map(category => {
							const name = category.category || category.name;
							const preview = products.find(product => product.categoryName === name);
							return (
								<button key={category.id ?? name} type="button" className="category-editorial" onClick={() => openCatalog(setCategory([name]))}>
									<img src={preview?.image || getGearImage(name)} alt="" loading="lazy" onError={event => useGearImageFallback(event, name)} />
									<span className="category-title">{name}</span>
									<span className="category-arrow" aria-hidden="true">↗</span>
								</button>
							);
						})}
					</div>
				</section>
			)}

			{featuredProducts.length > 0 && (
				<section className="home-section page-wrap" aria-labelledby="featured-products">
					<div className="section-intro">
						<h2 id="featured-products" className="page-heading">Featured gear</h2>
						<button type="button" className="button-outline" onClick={() => openCatalog()}>View all products <HiArrowUpRight aria-hidden="true" /></button>
					</div>
					<div className="product-grid">
						{featuredProducts.map(product => <ProductCard key={product.productId} {...product} />)}
					</div>
				</section>
			)}

			{audioCategories.length > 0 && (
				<section className="home-section page-wrap" aria-labelledby="audio-edit">
					<div className="home-audio-edit">
						<div>
							<h2 id="audio-edit">Find your sound.</h2>
							<p>Headphones for the commute, earbuds for the go, and speakers for your space.</p>
							<div className="home-audio-links">
								{audioCategories.map(name => (
									<button key={name} type="button" className="button-outline" onClick={() => openCatalog(setCategory([name]))}>
										{name} <HiArrowUpRight aria-hidden="true" />
									</button>
								))}
							</div>
						</div>
						<img src={audio} alt="" loading="lazy" width="420" height="420" />
					</div>
				</section>
			)}

			{categories.length > 3 && (
				<section className="home-section page-wrap" aria-labelledby="shop-categories">
					<div className="section-intro">
						<h2 id="shop-categories" className="page-heading">All departments</h2>
					</div>
					<ul className="home-departments">
						{categories.map(category => {
							const name = category.category || category.name;
							return (
								<li key={category.id ?? name}>
									<button type="button" onClick={() => openCatalog(setCategory([name]))}>
										{name} <HiArrowUpRight aria-hidden="true" />
									</button>
								</li>
							);
						})}
					</ul>
				</section>
			)}
			{brands.length > 0 && <section className="brand-strip">
				<div className="brand-strip-heading">
					<div className="eyebrow">The makers behind the gear</div>
					<h2>Shop by brand</h2>
				</div>
				<div className="brand-list">
					{brands.map((brand) => (
							<button key={brand} type="button" onClick={() => openCatalog(setBrand([brand]))}>
								{brand}
							</button>
						))}
				</div>
			</section>}

		</div>
	);
}
