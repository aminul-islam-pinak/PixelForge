import { DatabaseState } from '../types/index.js';

export const DEFAULT_CONTENT: DatabaseState = {
  adminUsername: null,
  adminPasswordHash: null,
  settings: {
    brandName: 'PixelForge',
    tagline: 'Precision in Every Pixel. Excellence in Every Project.',
    contactEmail: 'md.aminulislampinak@gmail.com',
    upworkUrl: 'https://www.upwork.com/freelancers/~010f5c5abc85a92490',
    linkedinUrl: 'https://www.linkedin.com/in/md-aminul-islam-pinak',
    whatsappNumber: '',
    freelancerName: 'Md. Aminul Islam',
    freelancerTitle: 'AI Image Annotation Specialist & E-commerce Solutions Provider',
    freelancerBio:
      'Independent specialist delivering calibrated computer vision training datasets and structured e-commerce catalog management for international founders, ML engineers, and retail teams.',
    freelancerAvatarUrl: '/assets/aistudio/1794720543895_a8c7190c.jpg',
  },
  services: [
    // Category A: AI Image Annotation (8 Services)
    {
      slug: 'bounding-box-annotation',
      title: 'Bounding Box Annotation',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Tight, edge-accurate 2D rectangular bounding boxes around target objects for reliable object localization models.',
      fullDescription:
        'PixelForge produces tight 2D bounding boxes calibrated strictly to object edges without background bleed. Every frame is reviewed against project taxonomy rules, occlusion guidelines, and truncation flags so object detectors learn clean spatial boundaries.',
      iconName: 'BoxSelect',
      deliverables: [
        'Tight-fit 2D bounding coordinates',
        'Multi-class taxonomy & attribute tags',
        'Occlusion and truncation state flags',
        'Multi-stage manual QA pass',
      ],
      formatsOrPlatforms: ['COCO JSON', 'YOLO TXT', 'Pascal VOC XML', 'CVAT XML', 'CSV'],
      useCases: [
        'Autonomous driving & traffic monitoring',
        'Retail shelf & inventory tracking',
        'Warehouse & logistics robotics',
        'Security & perimeter surveillance',
      ],
      qaStandard: 'Manual edge-precision inspection with guideline consistency audit prior to export.',
    },
    {
      slug: 'polygon-annotation',
      title: 'Polygon Annotation',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Multi-vertex contour tracing for irregular, curved, or asymmetric silhouettes where rectangles include excess noise.',
      fullDescription:
        'When rectangular boxes capture too much background clutter around complex shapes, our vertex-by-vertex polygon annotation traces exact contours. Ideal for apparel, rooftops, vehicles, agricultural crops, and irregular industrial parts.',
      iconName: 'Hexagon',
      deliverables: [
        'High-density vertex coordinate arrays',
        'Clean non-intersecting polygon paths',
        'Layered handling for overlapping items',
        'Consistent class naming & attributes',
      ],
      formatsOrPlatforms: ['COCO Segmentation JSON', 'LabelMe JSON', 'GeoJSON', 'CVAT'],
      useCases: [
        'Aerial & satellite rooftop mapping',
        'Fashion & apparel silhouette extraction',
        'Custom manufacturing defect localization',
        'Agricultural & botanical vision models',
      ],
      qaStandard: 'Vertex density & edge-hugging review across curved and occluded regions.',
    },
    {
      slug: 'semantic-segmentation',
      title: 'Semantic Segmentation',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Pixel-level classification assigning every region of an image to its corresponding semantic class label.',
      fullDescription:
        'We create dense pixel-wise masks that separate drivable roads, sidewalks, foliage, sky, buildings, or medical structures into unified class maps. Every border transition is refined to prevent jagged artifacts or misclassified boundary pixels.',
      iconName: 'Layers',
      deliverables: [
        'Indexed PNG & color-mapped masks',
        'Complete scene coverage with zero void gaps',
        'Class palette legend & JSON mapping',
        'Border-clean anti-bleed verification',
      ],
      formatsOrPlatforms: ['PNG Masks', 'COCO Stuff', 'Cityscapes Format', 'TFRecord Metadata'],
      useCases: [
        'Roadway & autonomous navigation scenes',
        'Geospatial land-use classification',
        'Interior architecture & room parsing',
        'Precision agriculture terrain analysis',
      ],
      qaStandard: 'Pixel-boundary inspection verifying zero unlabeled gaps between adjacent classes.',
    },
    {
      slug: 'instance-segmentation',
      title: 'Instance Segmentation',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Individual pixel masks separating every distinct object instance, even within crowded or overlapping scenes.',
      fullDescription:
        'Unlike semantic maps that group identical classes together, instance segmentation assigns a unique mask and ID to each individual person, vehicle, package, or SKU. Essential when models must both count and delineate overlapping objects.',
      iconName: 'ScanEye',
      deliverables: [
        'Unique per-instance mask arrays',
        'Crowded-scene overlap resolution',
        'Consistent instance ID tracking',
        'Validated RLE or polygon exports',
      ],
      formatsOrPlatforms: ['COCO RLE / Polygon', 'Labelbox JSON', 'Supervisely', 'CVAT'],
      useCases: [
        'Crowd density & pedestrian counting',
        'Bin-picking & robotic grasping',
        'Multi-item retail checkout systems',
        'Cell & microscopy object separation',
      ],
      qaStandard: 'Individual mask isolation audit checking overlapping boundaries and instance IDs.',
    },
    {
      slug: 'object-detection',
      title: 'Object Detection',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Structured multi-class object localization datasets engineered to train fast, accurate visual recognition pipelines.',
      fullDescription:
        'End-to-end object detection annotation covering small, distant, and partially occluded targets across diverse lighting conditions. We follow strict edge-case documentation so your detection dataset stays consistent across thousands of frames.',
      iconName: 'Crosshair',
      deliverables: [
        'Multi-class localized target labels',
        'Small-object & edge-case coverage',
        'Consistent attribute hierarchy',
        'Export-ready train/val manifest splits',
      ],
      formatsOrPlatforms: ['YOLO v5/v8/v11', 'COCO JSON', 'Pascal VOC', 'CreateML'],
      useCases: [
        'Automated quality inspection lines',
        'Smart parking & traffic analytics',
        'Drone & aerial asset detection',
        'E-commerce visual search indexing',
      ],
      qaStandard: 'Recall & false-negative sweep across every frame before final batch handoff.',
    },
    {
      slug: 'image-classification',
      title: 'Image Classification',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Structured single-label and multi-label image tagging to organize training corpora and visual catalogs.',
      fullDescription:
        'Accurate scene-level categorization, quality filtering, sentiment/safety moderation flags, and hierarchical attribute tagging. Ideal for building clean classification datasets and pre-filtering noisy scraped image pools.',
      iconName: 'Tags',
      deliverables: [
        'Single & multi-label classification tags',
        'Hierarchical attribute metadata',
        'Corrupt or duplicate image flagging',
        'Clean structured CSV/JSON manifests',
      ],
      formatsOrPlatforms: ['CSV', 'JSONL', 'TSV', 'Manifest JSON'],
      useCases: [
        'Content moderation & brand safety',
        'Visual catalog taxonomy sorting',
        'Document type & receipt routing',
        'Environmental condition tagging',
      ],
      qaStandard: 'Taxonomy compliance check ensuring uniform class definitions across batches.',
    },
    {
      slug: 'keypoint-annotation',
      title: 'Keypoint Annotation',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Precise anatomical, facial, and structural landmark placement for pose estimation and alignment models.',
      fullDescription:
        'Pixel-accurate landmark placement connected into consistent skeletal hierarchies. We mark visibility states (visible, occluded, not present) accurately so pose estimation and geometric alignment models train without noisy landmark drift.',
      iconName: 'GitCommitHorizontal',
      deliverables: [
        'Ordered landmark coordinate vectors',
        'Per-keypoint visibility flag encoding',
        'Consistent skeletal connection topology',
        'Sub-pixel visual verification',
      ],
      formatsOrPlatforms: ['COCO Keypoints JSON', 'CVAT Skeletons', 'Custom JSON'],
      useCases: [
        'Human body pose & ergonomics analysis',
        'Hand gesture & sign recognition',
        'Facial landmark & expression alignment',
        'Mechanical part orientation tracking',
      ],
      qaStandard: 'Left/right symmetry & visibility flag audit on every annotated skeleton.',
    },
    {
      slug: 'image-segmentation',
      title: 'Image Segmentation',
      category: 'ai-annotation',
      categoryLabel: 'AI Image Annotation',
      shortDescription:
        'Comprehensive foreground-background separation and multi-region image masking tailored to your model schema.',
      fullDescription:
        'Flexible pixel-level image segmentation combining foreground mattes, panoptic regions, and custom domain masks. Whether isolating products from complex scenes or partitioning specialized imagery, we deliver clean, edge-faithful masks.',
      iconName: 'Grid3X3',
      deliverables: [
        'Clean alpha & binary foreground masks',
        'Panoptic or custom region overlays',
        'Feather-free crisp object edges',
        'Batch consistency reporting',
      ],
      formatsOrPlatforms: ['Alpha PNG', 'COCO JSON', 'SVG Contours', 'Mask R-CNN JSON'],
      useCases: [
        'Virtual try-on & AR background swap',
        'Medical & scientific region isolation',
        'Automated studio cutout training',
        'Material & surface texture parsing',
      ],
      qaStandard: 'Edge sharpness inspection at high zoom across complex hair, fabric, and glass edges.',
    },

    // Category B: E-commerce Solutions (8 Services)
    {
      slug: 'ecommerce-product-listing',
      title: 'E-commerce Product Listing',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Conversion-focused product titles, structured bullet points, variations, and clean attributes tailored to marketplace standards.',
      fullDescription:
        'We build complete, accurate product listings across major storefronts and marketplaces. From parent-child size/color variations to structured specifications and readable copy, every listing is formatted to improve buyer clarity and search discoverability.',
      iconName: 'ShoppingBag',
      deliverables: [
        'Structured product titles & descriptions',
        'Parent-child SKU variation mapping',
        'Category, tag & attribute assignment',
        'Marketplace policy compliance check',
      ],
      formatsOrPlatforms: ['Shopify', 'Amazon Seller Central', 'WooCommerce', 'CSV / XLSX'],
      useCases: [
        'New brand catalog launches',
        'Multi-marketplace store expansion',
        'Seasonal collection rollouts',
        'Variation & option cleanup',
      ],
      qaStandard: 'Pre-publish checklist verifying SKU codes, pricing, images, and variation links.',
    },
    {
      slug: 'product-data-entry',
      title: 'Product Data Entry',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Accurate extraction, formatting, and migration of supplier specs, SKUs, pricing, and dimensions into clean store databases.',
      fullDescription:
        'Reliable manual and spreadsheet-assisted product data entry from supplier PDFs, manufacturer sheets, or legacy websites. We eliminate formatting errors, missing barcodes, and inconsistent units so your inventory records stay dependable.',
      iconName: 'TableProperties',
      deliverables: [
        'Standardized SKU, UPC/EAN & pricing sheets',
        'Supplier PDF-to-catalog transcription',
        'Unit & dimension normalization',
        'Duplicate & missing-field audit',
      ],
      formatsOrPlatforms: ['Excel / CSV', 'Google Sheets', 'Shopify Bulk Import', 'ERP Feeds'],
      useCases: [
        'Wholesale supplier onboarding',
        'Platform migration data preparation',
        'Large SKU spreadsheet cleanup',
        'Price & inventory spec updates',
      ],
      qaStandard: 'Cross-field validation checking SKU uniqueness, pricing decimals, and required columns.',
    },
    {
      slug: 'product-image-editing',
      title: 'Product Image Editing',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Color-accurate retouching, dust/blemish cleanup, natural shadow balancing, and consistent framing for commercial catalogs.',
      fullDescription:
        'Clean, trustworthy product visuals elevate buyer confidence. We refine raw product photos by removing dust, creases, and harsh reflections while preserving natural texture and true-to-life color across all catalog angles.',
      iconName: 'SlidersHorizontal',
      deliverables: [
        'Blemish, dust & reflection cleanup',
        'True-to-life color & white balance',
        'Natural drop or contact shadows',
        'Consistent aspect ratio & margin alignment',
      ],
      formatsOrPlatforms: ['High-Res JPEG / PNG', 'WebP', 'PSD Layers', 'Amazon / Shopify Specs'],
      useCases: [
        'Apparel, footwear & accessories catalogs',
        'Ceramics, homeware & studio goods',
        'Consumer electronics & packaging shots',
        'Marketplace gallery hero refinement',
      ],
      qaStandard: 'Side-by-side color & sharpness review calibrated to clean studio standards.',
    },
    {
      slug: 'background-removal',
      title: 'Background Removal',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Hand-drawn clipping paths and crisp background isolation for pure white marketplace compliance or transparent PNGs.',
      fullDescription:
        'Automated cutout tools frequently leave jagged halos or erase fine product edges. We perform precise pen-tool clipping paths and edge masking to deliver clean white (`#FFFFFF`), warm neutral, or transparent backgrounds ready for Amazon and Shopify.',
      iconName: 'Scissors',
      deliverables: [
        'Crisp hand-refined clipping paths',
        'Pure white or transparent PNG cutouts',
        'Zero background halo or edge fringing',
        'Optional subtle grounded shadow',
      ],
      formatsOrPlatforms: ['Transparent PNG', 'Pure White JPG', 'Layered TIFF / PSD'],
      useCases: [
        'Amazon main image white-background compliance',
        'Consistent Shopify collection grids',
        'Lookbooks & digital catalog composites',
        'Packaging & print layout assets',
      ],
      qaStandard: 'High-zoom edge inspection against both light and dark checkerboards.',
    },
    {
      slug: 'shopify-store-management',
      title: 'Shopify Store Management',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Ongoing storefront upkeep including product uploads, collection curation, navigation structure, and merchandising updates.',
      fullDescription:
        'Keep your Shopify storefront organized, current, and effortless to shop. We manage product uploads, smart/manual collections, metafields, menu navigation, alt text, and seasonal catalog updates with careful attention to store consistency.',
      iconName: 'Store',
      deliverables: [
        'Product & variant uploads via admin or CSV',
        'Collection rules, tags & filter organization',
        'Navigation menu & merchandising updates',
        'Image alt-text & URL handle hygiene',
      ],
      formatsOrPlatforms: ['Shopify Admin', 'Matrixify / CSV', 'Shopify Metafields'],
      useCases: [
        'Growing D2C brands needing daily catalog support',
        'Multi-collection storefront reorganization',
        'Seasonal drop scheduling & archive cleanup',
        'Store launch product population',
      ],
      qaStandard: 'Live storefront preview check across desktop and mobile product pages.',
    },
    {
      slug: 'amazon-virtual-assistance',
      title: 'Amazon Virtual Assistance',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Dedicated Seller Central support for flat-file catalog uploads, listing optimization, backend keywords, and catalog hygiene.',
      fullDescription:
        'Streamline daily Seller Central catalog tasks without operational bottlenecks. We assist Amazon sellers with structured flat-file preparation, parent-child variation setup, backend search term hygiene, image compliance checks, and catalog maintenance.',
      iconName: 'PackageCheck',
      deliverables: [
        'Flat-file template preparation & validation',
        'Title, bullet & backend keyword formatting',
        'Variation family structuring',
        'Catalog error & suppressed listing checks',
      ],
      formatsOrPlatforms: ['Amazon Seller Central', 'Inventory Flat Files', 'Amazon Brand Catalog'],
      useCases: [
        'Private label FBA catalog expansion',
        'Fixing broken parent-child variations',
        'Bulk SKU updates via category templates',
        'Ongoing catalog health monitoring',
      ],
      qaStandard: 'Pre-upload flat-file validation and marketplace image spec verification.',
    },
    {
      slug: 'product-catalog-management',
      title: 'Product Catalog Management',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Centralized catalog governance keeping SKUs, categories, pricing tiers, and media assets synchronized across channels.',
      fullDescription:
        'As catalogs scale past hundreds of SKUs, inconsistent naming and orphaned assets erode customer trust. We standardize taxonomy trees, unify attribute schemas, and keep your master product catalog clean across every sales channel.',
      iconName: 'FolderKanban',
      deliverables: [
        'Unified category & attribute taxonomy',
        'Cross-channel SKU & media synchronization',
        'Discontinued & out-of-stock SKU hygiene',
        'Structured master catalog documentation',
      ],
      formatsOrPlatforms: ['PIM Spreadsheets', 'Shopify / WooCommerce', 'Amazon / eBay Feeds'],
      useCases: [
        'Multi-channel retailers aligning store data',
        'B2B & wholesale catalog standardization',
        'Post-acquisition catalog consolidation',
        'Quarterly catalog audit & cleanup',
      ],
      qaStandard: 'Completeness scoring & schema consistency check across every active SKU.',
    },
    {
      slug: 'ecommerce-data-management',
      title: 'E-commerce Data Management',
      category: 'ecommerce',
      categoryLabel: 'E-commerce Solutions',
      shortDescription:
        'Clean, structured back-office spreadsheets, inventory reconciliation, order/catalog exports, and vendor feed normalization.',
      fullDescription:
        'Turn fragmented vendor spreadsheets and messy store exports into clean, reliable operational data. We normalize supplier feeds, reconcile SKU attributes, clean duplicate records, and prepare structured files ready for import or reporting.',
      iconName: 'Database',
      deliverables: [
        'Normalized vendor & inventory spreadsheets',
        'Deduplicated product & attribute tables',
        'Structured import-ready CSV/XLSX files',
        'Clear change logs & data audit notes',
      ],
      formatsOrPlatforms: ['Excel / XLSX', 'CSV / TSV', 'Google Sheets', 'JSON Product Feeds'],
      useCases: [
        'Multi-vendor dropship feed normalization',
        'Inventory spreadsheet reconciliation',
        'Historical catalog cleanup & archiving',
        'Clean dataset exports for analytics',
      ],
      qaStandard: 'Row-level integrity verification checking encoding, SKU formatting, and zero data truncation.',
    },
  ],
  portfolio: [
    // Category A: AI Image Annotation Projects
    {
      id: 'sample-street-bbox-seg',
      title: 'Urban Mobility Detection & Segmentation',
      category: 'AI Image Annotation',
      sampleLabel: 'Category A · Demonstration Sample',
      summary:
        'Multi-class urban traffic scene demonstrating tight bounding boxes, polygon paths, and semantic masks for vehicles, cyclists, pedestrians, and roadway surfaces.',
      imageUrl: '/src/assets/images/annotation_street_scene_1796183710788.jpg',
      deliverableFormat: 'COCO JSON + Indexed PNG Masks',
      focusAreas: ['Bounding Box', 'Polygon Contour', 'Semantic Masking'],
    },
    {
      id: 'sample-warehouse-object-detection',
      title: 'Warehouse Carton & Autonomous Trolley Detection',
      category: 'Object Detection',
      sampleLabel: 'Category A · Demonstration Sample',
      summary:
        'Logistics aisle specimen featuring tight 2D bounding boxes across stacked shipping cartons, timber pallets, racking bays, and autonomous warehouse vehicles.',
      imageUrl: '/src/assets/images/sample_warehouse_logistics_cv_1796185119923.jpg',
      deliverableFormat: 'YOLO v8 TXT + COCO JSON',
      focusAreas: ['Dense Box Labeling', 'Pallet Hierarchy', 'AMR Target Localization'],
    },
    {
      id: 'sample-aerial-rooftop-polygon',
      title: 'Aerial Rooftop & Courtyard Polygon Segmentation',
      category: 'Image Segmentation',
      sampleLabel: 'Category A · Demonstration Sample',
      summary:
        'Top-down aerial mapping sample with high-density vertex polygons isolating pitched terracotta roofs, slate dormers, garden hedges, and paved courtyards.',
      imageUrl: '/src/assets/images/sample_aerial_rooftop_polygon_1796185120338.jpg',
      deliverableFormat: 'GeoJSON + Cityscapes PNG Masks',
      focusAreas: ['Polygon Vertices', 'Zero Void Gaps', 'Geospatial Taxonomy'],
    },
    {
      id: 'sample-object-detection-traffic',
      title: 'Multi-Agent Street Object Localization',
      category: 'Object Detection',
      sampleLabel: 'Category A · Demonstration Sample',
      summary:
        'Calibrated object localization sample isolating moving vehicles, vulnerable road users, and background street elements with strict occlusion tagging.',
      imageUrl: '/src/assets/images/annotation_street_scene_1796183710788.jpg',
      deliverableFormat: 'Pascal VOC XML + COCO JSON',
      focusAreas: ['Tight Edge Fit', 'Occlusion Tagging', 'Class Consistency'],
    },
    {
      id: 'sample-warehouse-instance-mask',
      title: 'Logistics Inventory Instance Segmentation',
      category: 'AI Image Annotation',
      sampleLabel: 'Category A · Demonstration Sample',
      summary:
        'Per-instance pixel masking separating individual stacked boxes and aisle obstacles to support robotic picking and warehouse navigation models.',
      imageUrl: '/src/assets/images/sample_warehouse_logistics_cv_1796185119923.jpg',
      deliverableFormat: 'COCO RLE / Polygon JSON',
      focusAreas: ['Instance IDs', 'Overlap Separation', 'QA Edge Audit'],
    },

    // Category B: E-commerce Solutions Projects
    {
      id: 'sample-ecommerce-skincare-listing',
      title: 'Botanical Skincare Shopify Listing & Variant Setup',
      category: 'E-commerce Product Listing',
      sampleLabel: 'Category B · Demonstration Sample',
      summary:
        'Complete Shopify and Amazon listing structure featuring clean studio imagery, size/volume variations, standardized metafields, and keyword-aligned alt text.',
      imageUrl: '/src/assets/images/sample_ecommerce_skincare_studio_1796185120791.jpg',
      deliverableFormat: 'Shopify CSV + Amazon Flat File',
      focusAreas: ['Variant Mapping', 'Structured Copy', 'SEO Alt-Text'],
    },
    {
      id: 'sample-ecommerce-watch-retouch',
      title: 'Luxury Timepiece Macro Retouch & Shadow Calibration',
      category: 'Product Image Editing',
      sampleLabel: 'Category B · Demonstration Sample',
      summary:
        'High-precision commercial retouching removing micro-dust and harsh reflections on brushed steel while preserving calfskin strap grain and natural contact shadow.',
      imageUrl: '/src/assets/images/sample_ecommerce_watch_retouch_1796185121243.jpg',
      deliverableFormat: 'High-Res JPG + Transparent PNG + PSD',
      focusAreas: ['Dust Cleanup', 'Metal Reflection Control', 'Contact Shadow'],
    },
    {
      id: 'sample-ecommerce-retouch',
      title: 'Artisanal Ceramic Background Isolation & Retouch',
      category: 'Product Image Editing',
      sampleLabel: 'Category B · Demonstration Sample',
      summary:
        'Transformation of a casual natural-light cafe snapshot into a clean, color-calibrated studio product frame with distraction removal and grounded shadow.',
      imageUrl: '/src/assets/images/ecommerce_product_after_1796183711277.jpg',
      secondaryImageUrl: '/src/assets/images/ecommerce_product_before_1796183710518.jpg',
      deliverableFormat: 'High-Res JPG + Transparent PNG',
      focusAreas: ['Background Removal', 'Color Calibration', 'Natural Shadow'],
    },
    {
      id: 'sample-ecommerce-catalog-spec',
      title: 'Multi-Channel Product Data Entry & Catalog Hygiene',
      category: 'E-commerce Product Listing',
      sampleLabel: 'Category B · Demonstration Sample',
      summary:
        'Supplier spec extraction, SKU normalization, dimension unit alignment, and structured collection tagging prepared for seamless storefront import.',
      imageUrl: '/src/assets/images/about_editorial_workspace_1796183710174.jpg',
      deliverableFormat: 'Master PIM XLSX + Shopify Bulk CSV',
      focusAreas: ['Data Normalization', 'SKU Deduplication', 'Collection Rules'],
    },
    {
      id: 'sample-ecommerce-studio-framing',
      title: 'Minimalist Storefront Collection Framing & Cutout',
      category: 'Product Image Editing',
      sampleLabel: 'Category B · Demonstration Sample',
      summary:
        'Consistent aspect-ratio alignment, soft ivory background harmonization, and crisp edge masking across multi-item studio product photography.',
      imageUrl: '/src/assets/images/hero_pixelforge_studio_1796183709152.jpg',
      deliverableFormat: 'Web-Optimized WebP + White JPG',
      focusAreas: ['Aspect Consistency', 'Clipping Path', 'Warm Neutral Grading'],
    },
  ],
  blogPosts: [
    {
      slug: 'bounding-box-vs-polygon-annotation-guide',
      title: 'Bounding Box vs. Polygon Annotation: Choosing the Right Geometry for Computer Vision',
      category: 'AI Image Annotation',
      excerpt:
        'How annotation geometry affects model accuracy, labeling speed, and edge-case noise across retail, mobility, and industrial vision datasets.',
      content: [
        'Selecting the right annotation shape is one of the highest-leverage decisions when preparing a computer vision training dataset. While 2D bounding boxes offer speed and simplicity for rectangular or upright targets, irregular silhouettes often introduce excessive background pixels inside a rectangular box.',
        'Bounding box annotation excels when objects have predictable proportions and clear separation—such as vehicles on highways, boxed retail inventory, or distant pedestrians. Keeping boxes tight to the outermost visible pixel prevents models from learning surrounding road or shelf clutter as part of the object signature.',
        'Polygon annotation becomes essential when objects are curved, rotated, diagonal, or tightly clustered. For example, aerial rooftop mapping, garment contours, or agricultural leaf inspection lose accuracy under rectangular boxes because nearly half the box area can consist of background.',
        'At PixelForge, we help ML teams balance labeling precision against dataset budget—recommending tight bounding boxes where speed and scale matter, and multi-vertex polygons or instance masks wherever boundary fidelity drives downstream performance.',
      ],
      publishedAt: 'November 2026',
      readTime: '4 min read',
      featured: true,
      seoTitle: 'Bounding Box vs. Polygon Annotation Guide | PixelForge',
      seoDescription:
        'Learn when to choose 2D bounding boxes versus polygon annotation for cleaner computer vision training datasets.',
    },
    {
      slug: 'quality-assurance-checklist-for-segmentation-datasets',
      title: 'A Practical Quality Assurance Checklist for Semantic & Instance Segmentation',
      category: 'Computer Vision',
      excerpt:
        'Key boundary, occlusion, and taxonomy checks that prevent silent training drift in pixel-level image segmentation projects.',
      content: [
        'Pixel-level segmentation models are remarkably sensitive to subtle labeling inconsistencies. A single batch with loose borders or inconsistent occlusion rules can degrade intersection-over-union (IoU) metrics across an entire validation split.',
        'Before exporting COCO RLE or indexed PNG masks, every project benefits from a clear, repeatable QA protocol: verifying zero unlabeled void gaps between adjacent semantic classes, confirming consistent instance IDs in crowded scenes, and checking fine boundaries at 200% zoom.',
        'Clear written edge-case guidelines—covering reflections, transparent glass, shadows, and partial occlusion—ensure every annotated frame speaks the exact same visual language.',
      ],
      publishedAt: 'November 2026',
      readTime: '5 min read',
      seoTitle: 'Quality Assurance Checklist for Image Segmentation | PixelForge',
      seoDescription:
        'Practical QA standards for semantic and instance segmentation datasets to reduce label noise and improve model precision.',
    },
    {
      slug: 'amazon-product-listing-structure-that-converts',
      title: 'Structuring Amazon Product Listings for Clarity, Compliance, and Search Visibility',
      category: 'Amazon Product Listing',
      excerpt:
        'How clean variation families, scannable bullet hierarchy, and accurate backend attributes reduce catalog friction on Amazon.',
      content: [
        'Strong Amazon listings balance marketplace policy compliance with effortless buyer comprehension. Overstuffed titles and broken parent-child variations confuse shoppers and trigger avoidable catalog suppressions.',
        'Start with a clean flat-file structure: assign consistent parent SKUs, verify accurate variation themes (such as SizeName-ColorName), and keep titles readable while placing primary attributes early.',
        'Equally critical are pure-white main images, accurate item dimensions, and clean backend search terms free of duplicate or prohibited phrases. Treating catalog data with engineering-grade discipline pays off in fewer listing errors and higher shopper trust.',
      ],
      publishedAt: 'October 2026',
      readTime: '4 min read',
      seoTitle: 'Structuring Amazon Product Listings | PixelForge',
      seoDescription:
        'Best practices for Amazon Seller Central flat files, variation mapping, and compliant product listing formatting.',
    },
    {
      slug: 'shopify-catalog-hygiene-scaling-stores',
      title: 'Shopify Catalog Hygiene: Organizing Collections, Tags, and Metafields Before You Scale',
      category: 'Shopify',
      excerpt:
        'Preventing messy filters, broken URL handles, and duplicate SKU variants as your Shopify storefront grows.',
      content: [
        'Many growing Shopify stores start with ad-hoc tags and inconsistent product titles that quickly turn collection filtering into a headache once the catalog crosses a few hundred SKUs.',
        'Establishing a clean naming convention for product types, standardized metafields for materials and dimensions, and predictable URL handles keeps storefront navigation intuitive.',
        'Consistent image aspect ratios and descriptive alt text also elevate both visual polish and organic search accessibility across collection grids.',
      ],
      publishedAt: 'October 2026',
      readTime: '4 min read',
      seoTitle: 'Shopify Catalog Hygiene Guide | PixelForge',
      seoDescription:
        'Organize Shopify collections, tags, metafields, and product data cleanly for scalable storefront management.',
    },
    {
      slug: 'ecommerce-product-image-optimization-standards',
      title: 'Why Hand-Refined Background Removal Outperforms Automated Cutouts for Luxury Brands',
      category: 'Product Image Optimization',
      excerpt:
        'Preserving crisp silhouettes, true fabric edges, and grounded shadows in high-trust e-commerce product photography.',
      content: [
        'One-click automated background removers work well for quick drafts, yet they frequently struggle with translucent glass, fine hair, light-colored ceramics on pale surfaces, or soft natural shadows.',
        'For brands selling on Shopify or Amazon, halo artifacts and jagged edges subtly undermine perceived product quality. Precision clipping paths paired with balanced contact shadows keep products anchored naturally on clean ivory or pure white canvases.',
        'Combining consistent framing margins with web-optimized compression ensures collection pages look editorial while loading rapidly on mobile devices.',
      ],
      publishedAt: 'October 2026',
      readTime: '3 min read',
      seoTitle: 'Product Image Optimization & Background Removal | PixelForge',
      seoDescription:
        'Why precision background removal and natural shadow retouching elevate luxury and marketplace e-commerce conversion.',
    },
    {
      slug: 'preparing-clean-supplier-product-data',
      title: 'Turning Fragmented Supplier Spreadsheets into Clean, Import-Ready E-commerce Feeds',
      category: 'E-commerce Tips',
      excerpt:
        'A workflow for normalizing units, validating barcodes, and eliminating duplicate records before bulk catalog imports.',
      content: [
        'Supplier product sheets rarely arrive ready for direct storefront import. Mixed measurement units, inconsistent capitalization, missing EAN/UPC codes, and HTML clutter inside description cells can break bulk uploads.',
        'Before importing, normalize units across every row, verify unique SKU identifiers, separate variant attributes cleanly, and validate image URLs.',
        'Clean master spreadsheets save hours of manual troubleshooting inside Shopify or Seller Central and create a dependable single source of truth for future channel expansion.',
      ],
      publishedAt: 'September 2026',
      readTime: '4 min read',
      seoTitle: 'Normalizing Supplier Product Data | PixelForge',
      seoDescription:
        'Step-by-step approach to cleaning supplier spreadsheets and preparing structured CSV product feeds.',
    },
  ],
  testimonials: [
    {
      id: 'placeholder-1',
      quote:
        '[Editable Placeholder] Client feedback on AI image annotation precision, guideline adherence, and timely dataset delivery can be added here via the Admin Dashboard once verified.',
      clientName: 'Client Name Placeholder',
      clientRole: 'Computer Vision Lead',
      company: 'Verified Client Organization',
      isPlaceholder: true,
    },
    {
      id: 'placeholder-2',
      quote:
        '[Editable Placeholder] Verified feedback regarding Shopify catalog management, Amazon listing structure, and product image retouching can be published here from the Admin Dashboard.',
      clientName: 'Client Name Placeholder',
      clientRole: 'E-commerce Founder',
      company: 'Verified Retail Brand',
      isPlaceholder: true,
    },
    {
      id: 'placeholder-3',
      quote:
        '[Editable Placeholder] Genuine client testimonial highlighting clear communication, confidentiality, and QA consistency will appear here once added.',
      clientName: 'Client Name Placeholder',
      clientRole: 'Operations Director',
      company: 'Verified Partner',
      isPlaceholder: true,
    },
  ],
  faqs: [
    {
      id: 'faq-1',
      question: 'What services does PixelForge provide?',
      answer:
        'PixelForge specializes in two core areas: AI Image Annotation (bounding boxes, polygons, semantic and instance segmentation, object detection, image classification, keypoints, and image masking) and E-commerce Solutions (product listing, data entry, image editing, background removal, Shopify store management, Amazon virtual assistance, catalog management, and e-commerce data management).',
    },
    {
      id: 'faq-2',
      question: 'What is AI Image Annotation?',
      answer:
        'AI Image Annotation is the process of accurately labeling visual data—such as identifying objects, tracing boundaries, or classifying regions—so machine learning and computer vision models can recognize and interpret images reliably in real-world applications.',
    },
    {
      id: 'faq-3',
      question: 'Which annotation techniques do you support?',
      answer:
        'We support 2D Bounding Box Annotation, Polygon Annotation, Semantic Segmentation, Instance Segmentation, Object Detection, Image Classification, Keypoint/Landmark Annotation, and foreground/region Image Segmentation across standard export formats including COCO JSON, YOLO, Pascal VOC XML, CVAT, and indexed PNG masks.',
    },
    {
      id: 'faq-4',
      question: 'Do you provide E-commerce Product Listing?',
      answer:
        'Yes. We prepare structured product titles, bullet points, descriptions, parent-child variations, pricing, attributes, and clean categorization formatted to your storefront or marketplace specifications.',
    },
    {
      id: 'faq-5',
      question: 'Do you offer Shopify Management?',
      answer:
        'Yes. Our Shopify Store Management service covers product and variant uploads, collection organization, tagging and filter structure, metafield formatting, image alt-text updates, and ongoing catalog upkeep.',
    },
    {
      id: 'faq-6',
      question: 'Can you help Amazon sellers?',
      answer:
        'Yes. We support Amazon sellers with Seller Central catalog tasks including inventory flat-file preparation, parent-child variation structuring, listing copy formatting, backend keyword organization, and main-image white-background compliance.',
    },
    {
      id: 'faq-7',
      question: 'How can I start a project?',
      answer:
        'You can start by submitting your requirements through the Get a Free Quote form, emailing md.aminulislampinak@gmail.com directly, or connecting through our verified Upwork profile. We begin with a clear project discussion to align on guidelines, format, and timeline.',
    },
    {
      id: 'faq-8',
      question: 'How can I request a quotation?',
      answer:
        'Use the "Get a Free Quote" form on our website to share your service selection, project scope, optional sample file, budget range, and preferred deadline. We review every inquiry carefully and respond with a tailored project plan.',
    },
    {
      id: 'faq-9',
      question: 'What is your project delivery process?',
      answer:
        'We follow a four-step workflow: 01. Project Discussion to clarify guidelines and deliverables, 02. Project Planning to structure the workflow and edge cases, 03. Execution & Quality Check with manual verification for accuracy, and 04. Final Delivery with open communication for feedback.',
    },
    {
      id: 'faq-10',
      question: 'How can I contact PixelForge?',
      answer:
        'You can reach PixelForge directly by email at md.aminulislampinak@gmail.com, submit a message through our Contact form, or initiate a contract on Upwork via our featured profile link.',
    },
  ],
  quotes: [],
  contacts: [],
};
