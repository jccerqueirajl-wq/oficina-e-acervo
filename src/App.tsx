import { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  Input,
  makeStyles,
  mergeClasses,
  tokens,
} from "@fluentui/react-components";
import {
  ArrowDownRegular as ArrowDown,
  ArrowRightRegular as ArrowRight,
  ArrowUpRightRegular as ArrowUpRight,
  BotSparkleRegular as BotSparkle,
  BookOpenRegular as BookOpen,
  BoxRegular as Box,
  CheckmarkRegular as Checkmark,
  ChevronDownRegular as ChevronDown,
  CubeRegular as Cube,
  GridRegular as Grid,
  HeartFilled as HeartIconFilled,
  HeartRegular as Heart,
  SearchRegular as Search,
  ShieldTaskRegular as ShieldTask,
  SparkleRegular as Sparkle,
} from "@fluentui/react-icons";
import { products, type Category, type Product } from "./api";

const categories: { label: Category; icon: typeof Grid; count: string }[] = [
  { label: "Todos", icon: Grid, count: "07" },
  { label: "E-books", icon: BookOpen, count: "02" },
  { label: "Agentes de IA", icon: BotSparkle, count: "02" },
  { label: "Digitais", icon: Cube, count: "02" },
  { label: "Físicos", icon: Box, count: "01" },
];

const useStyles = makeStyles({
  filterInput: {
    width: "100%",
    backgroundColor: "transparent",
    border: "none",
    minWidth: "0",
    "& input": { color: tokens.colorNeutralForeground1 },
  },
});

function ProductGlyph({ kind }: { kind: Product["icon"] }) {
  if (kind === "bot") return <BotSparkle className="product-glyph" />;
  if (kind === "sheet") return <Grid className="product-glyph" />;
  if (kind === "box") return <Box className="product-glyph" />;
  return <BookOpen className="product-glyph" />;
}

function App() {
  const [activeCategory, setActiveCategory] = useState<Category>("Todos");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState<number[]>([]);
  const styles = useStyles();

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === "Todos" || product.category === activeCategory;
    const searchText = `${product.name} ${product.description} ${product.category}`.toLocaleLowerCase("pt-BR");
    return matchesCategory && searchText.includes(query.toLocaleLowerCase("pt-BR"));
  }), [activeCategory, query]);

  const toggleSaved = (id: number) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <div className="site">
      <div className="announcement">
        <Sparkle fontSize={14} />
        <span>Um acervo feito para quem está construindo algo</span>
        <span className="announcement-link">Conheça a curadoria <ArrowRight fontSize={13} /></span>
      </div>

      <header className="topbar">
        <a className="brand" href="#" aria-label="Oficina & Acervo, início">
          <span className="brand-mark"><span>O</span><i>&</i></span>
          <span className="brand-name">oficina<span>&</span>acervo</span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#colecao">Explorar</a>
          <a href="#colecao">E-books</a>
          <a href="#colecao">Agentes de IA</a>
          <a href="#sobre">Nossa curadoria</a>
        </nav>
        <div className="topbar-actions">
          <Button appearance="primary" className="top-cta" onClick={() => document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" })}>
            Explorar acervo <ArrowUpRight fontSize={16} />
          </Button>
        </div>
        <a className="mobile-menu" href="#colecao" aria-label="Ir para o acervo"><Grid fontSize={20} /></a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> CURADORIA PARA QUEM FAZ</div>
            <h1>Boas ideias merecem<br />um <span>bom começo.</span></h1>
            <p className="hero-description">Produtos digitais, agentes e itens selecionados num só lugar.</p>
            <p className="hero-subcopy">Ferramentas e inspiração para transformar seus próximos passos em algo concreto.</p>
            <div className="hero-buttons">
              <Button appearance="primary" className="hero-cta" onClick={() => document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" })}>
                Descobrir o acervo <ArrowRight fontSize={16} />
              </Button>
              <a className="text-link" href="#sobre">Como funciona <ArrowDown fontSize={14} /></a>
            </div>
            <div className="social-proof">
              <div className="avatar-stack"><span>R</span><span>M</span><span>A</span><span>+</span></div>
              <div><strong>Feito para quem empreende</strong><small>Uma seleção com intenção, não mais ruído.</small></div>
            </div>
          </div>
          <div className="hero-art" aria-label="Seleção de produtos da Oficina & Acervo">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-spark spark-one">✳</div><div className="hero-spark spark-two">✦</div>
            <div className="hero-product hero-product-back">
              <span className="mini-label">GUIA DIGITAL</span>
              <span className="back-book-title">IDEIAS<br />EM MOVIMENTO</span>
              <span className="book-line" />
            </div>
            <div className="hero-product hero-product-main">
              <div className="product-topline"><span>OFICINA & ACERVO</span><Sparkle fontSize={16} /></div>
              <div className="cover-orb"><span>O</span><i>&</i></div>
              <h2>O próximo<br />passo é seu.</h2>
              <span className="cover-caption">UM GUIA PARA FAZER ACONTECER</span>
            </div>
            <div className="floating-note"><span className="note-icon"><Checkmark fontSize={14} /></span><span><b>Escolhas com propósito</b><small>Curadoria que faz sentido</small></span></div>
            <div className="hero-index">01 <span /> 04</div>
          </div>
          <div className="hero-bottom-line"><span>IDEIAS PARA TIRAR DO PAPEL</span><span>01 — 04</span></div>
        </section>

        <section className="trust-row" aria-label="Diferenciais">
          <div><span className="trust-icon"><ShieldTask /></span><span><b>Curadoria de verdade</b><small>Escolhido a dedo, para você.</small></span></div>
          <span className="trust-separator" />
          <div><span className="trust-icon"><Sparkle /></span><span><b>Feito para evoluir</b><small>Ideias que acompanham seu ritmo.</small></span></div>
          <span className="trust-separator" />
          <div><span className="trust-icon"><Heart /></span><span><b>Menos ruído, mais intenção</b><small>Só o que vale espaço na sua rotina.</small></span></div>
        </section>

        <section className="collection section-wrap" id="colecao">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-dot" /> O QUE VOCÊ PROCURA?</div><h2>Encontre seu próximo <span>recurso.</span></h2></div>
            <a className="all-link" href="#produtos">Ver todos os produtos <ArrowRight fontSize={15} /></a>
          </div>
          <div className="category-tabs" role="tablist" aria-label="Categorias de produtos">
            {categories.map(({ label, icon: Icon, count }) => (
              <button key={label} className={mergeClasses("category-tab", activeCategory === label && "active")} role="tab" aria-selected={activeCategory === label} onClick={() => setActiveCategory(label)}>
                <Icon fontSize={17} /><span>{label}</span><small>{count}</small>
              </button>
            ))}
          </div>

          <div className="catalog-toolbar" id="produtos">
            <div><span className="result-count">{visibleProducts.length} produtos</span><span className="toolbar-divider" /> <span className="sort-label">Ordenar por: <b>Em destaque</b><ChevronDown fontSize={14} /></span></div>
            <div className="search-box"><Search fontSize={17} /><Input className={styles.filterInput} appearance="underline" value={query} onChange={(_, data) => setQuery(data.value)} placeholder="Buscar no acervo..." aria-label="Buscar produtos" /></div>
          </div>

          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <Card key={product.id} className="product-card">
                <div className={mergeClasses("product-art", product.art)}>
                  <div className="art-top"><span>{product.category.toUpperCase()}</span><button className={mergeClasses("favorite", saved.includes(product.id) && "is-saved")} aria-label={saved.includes(product.id) ? "Remover dos favoritos" : "Salvar nos favoritos"} onClick={() => toggleSaved(product.id)}>{saved.includes(product.id) ? <HeartIconFilled fontSize={17} /> : <Heart fontSize={17} />}</button></div>
                  {product.badge && <Badge className="product-badge" appearance="filled">{product.badge}</Badge>}
                  <div className="art-center"><ProductGlyph kind={product.icon} /><span className="art-title">{product.name}</span></div>
                  <span className="art-index">{String(index + 1).padStart(2, "0")} / {String(visibleProducts.length).padStart(2, "0")}</span>
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="product-bottom"><div><strong>{product.price}</strong>{product.oldPrice && <del>{product.oldPrice}</del>}</div>
                    {product.checkoutUrl ? (
                      <a className="product-action" href={product.checkoutUrl} target="_blank" rel="noopener noreferrer" aria-label={`Comprar ${product.name}`}>
                        Comprar <ArrowUpRight fontSize={16} />
                      </a>
                    ) : (
                      <Button appearance="subtle" className="product-action" disabled>Em breve</Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
            {visibleProducts.length === 0 && <div className="empty-state"><Search fontSize={24} /><b>Nenhum resultado por aqui.</b><span>Tente outra busca ou escolha uma categoria diferente.</span></div>}
          </div>
        </section>

        <section className="manifesto section-wrap" id="sobre">
          <div className="manifesto-mark"><span>O</span><i>&</i></div>
          <div><div className="eyebrow"><span className="eyebrow-dot" /> UMA LOJA, UM PROPÓSITO</div><h2>Seu próximo capítulo<br />começa com <span>uma boa escolha.</span></h2><p>A Oficina & Acervo reúne recursos úteis e ideias bem pensadas para acompanhar quem está construindo o próprio caminho.</p><a href="#colecao" className="manifesto-link">Encontre o que faz sentido <ArrowRight fontSize={16} /></a></div>
          <div className="manifesto-decoration"><span>FAÇA</span><span>ACONTECER</span><Sparkle /></div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark"><span>O</span><i>&</i></span><span className="brand-name">oficina<span>&</span>acervo</span></a>
        <span className="footer-tagline">Produtos digitais, agentes e itens selecionados num só lugar.</span>
        <span className="footer-copy">© 2025 Oficina & Acervo. Feito com intenção.</span>
      </footer>
    </div>
  );
}

export default App;
