// components/CostEstimator/RoomCostEstimator.jsx
import React, { useState, useMemo } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Slider,
  Button,
  Stepper,
  Step,
  StepLabel,
  Grid,
  Chip,
  Divider,
  Paper,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Radio,
  RadioGroup,
  FormLabel,
  LinearProgress,
  Tooltip,
  IconButton,
} from "@mui/material";
import {
  ExpandMore,
  Home,
  Bathtub,
  Kitchen,
  Bed,
  Weekend,
  Dining,
  Work,
  Calculate,
  Download,
  Share,
  Info,
  CheckCircle,
  Build,
  FormatPaint,
  Lightbulb,
  Chair,
} from "@mui/icons-material";

// ============ PRICING DATA ============
const PRICING_DATA = {
  // Per Square Foot Rates
  baseRates: {
    new: {
      basic: 800,
      standard: 1200,
      premium: 2000,
      luxury: 3500,
    },
    renovation: {
      basic: 600,
      standard: 900,
      premium: 1500,
      luxury: 2800,
    },
  },

  // Room Type Multipliers
  roomMultipliers: {
    living_room: 1.0,
    bedroom: 0.9,
    master_bedroom: 1.1,
    bathroom: 1.5,
    kitchen: 1.8,
    dining_room: 0.85,
    study_room: 0.8,
    kids_room: 1.0,
    pooja_room: 1.2,
    balcony: 0.6,
  },

  // City-wise Multipliers
  cityMultipliers: {
    mumbai: 1.4,
    delhi: 1.3,
    bangalore: 1.25,
    pune: 1.1,
    hyderabad: 1.15,
    chennai: 1.1,
    kolkata: 1.0,
    ahmedabad: 0.95,
    jaipur: 0.9,
    lucknow: 0.85,
    other: 0.8,
  },

  // Room-specific Items with Costs
  roomItems: {
    living_room: {
      flooring: [
        { id: "vitrified", name: "Vitrified Tiles", rate: 80, unit: "sq.ft" },
        { id: "marble", name: "Italian Marble", rate: 250, unit: "sq.ft" },
        { id: "wooden", name: "Wooden Flooring", rate: 180, unit: "sq.ft" },
        { id: "granite", name: "Granite", rate: 150, unit: "sq.ft" },
        { id: "laminate", name: "Laminate Flooring", rate: 120, unit: "sq.ft" },
      ],
      walls: [
        { id: "paint", name: "Premium Paint", rate: 25, unit: "sq.ft" },
        {
          id: "wallpaper",
          name: "Designer Wallpaper",
          rate: 60,
          unit: "sq.ft",
        },
        { id: "texture", name: "Texture Paint", rate: 45, unit: "sq.ft" },
        { id: "paneling", name: "Wall Paneling", rate: 150, unit: "sq.ft" },
        { id: "stone", name: "Stone Cladding", rate: 200, unit: "sq.ft" },
      ],
      ceiling: [
        { id: "pop", name: "POP False Ceiling", rate: 75, unit: "sq.ft" },
        { id: "gypsum", name: "Gypsum False Ceiling", rate: 95, unit: "sq.ft" },
        {
          id: "wooden_ceiling",
          name: "Wooden Ceiling",
          rate: 180,
          unit: "sq.ft",
        },
        { id: "simple", name: "Simple Paint", rate: 20, unit: "sq.ft" },
      ],
      furniture: [
        {
          id: "sofa",
          name: "Sofa Set (3+2)",
          price: 45000,
          quality: { basic: 25000, standard: 45000, premium: 85000 },
        },
        {
          id: "tv_unit",
          name: "TV Unit",
          price: 35000,
          quality: { basic: 18000, standard: 35000, premium: 65000 },
        },
        {
          id: "center_table",
          name: "Center Table",
          price: 15000,
          quality: { basic: 8000, standard: 15000, premium: 35000 },
        },
        {
          id: "shoe_rack",
          name: "Shoe Rack",
          price: 12000,
          quality: { basic: 6000, standard: 12000, premium: 25000 },
        },
        {
          id: "display_unit",
          name: "Display Unit",
          price: 25000,
          quality: { basic: 15000, standard: 25000, premium: 50000 },
        },
        {
          id: "console",
          name: "Console Table",
          price: 18000,
          quality: { basic: 10000, standard: 18000, premium: 40000 },
        },
      ],
      electrical: [
        {
          id: "chandelier",
          name: "Chandelier",
          price: 15000,
          quality: { basic: 5000, standard: 15000, premium: 45000 },
        },
        {
          id: "led_panel",
          name: "LED Panel Lights",
          price: 800,
          unit: "piece",
        },
        {
          id: "cove_light",
          name: "Cove Lighting",
          rate: 150,
          unit: "running.ft",
        },
        {
          id: "smart_switches",
          name: "Smart Switches",
          price: 3000,
          unit: "set",
        },
        {
          id: "fan",
          name: "Designer Fan",
          price: 8000,
          quality: { basic: 3000, standard: 8000, premium: 20000 },
        },
      ],
    },

    bedroom: {
      flooring: [
        { id: "vitrified", name: "Vitrified Tiles", rate: 80, unit: "sq.ft" },
        { id: "wooden", name: "Wooden Flooring", rate: 180, unit: "sq.ft" },
        { id: "laminate", name: "Laminate Flooring", rate: 120, unit: "sq.ft" },
        { id: "carpet", name: "Wall-to-Wall Carpet", rate: 100, unit: "sq.ft" },
      ],
      walls: [
        { id: "paint", name: "Premium Paint", rate: 25, unit: "sq.ft" },
        {
          id: "wallpaper",
          name: "Designer Wallpaper",
          rate: 60,
          unit: "sq.ft",
        },
        { id: "texture", name: "Texture Paint", rate: 45, unit: "sq.ft" },
        { id: "accent", name: "Accent Wall", rate: 120, unit: "sq.ft" },
      ],
      ceiling: [
        { id: "pop", name: "POP False Ceiling", rate: 75, unit: "sq.ft" },
        { id: "gypsum", name: "Gypsum False Ceiling", rate: 95, unit: "sq.ft" },
        { id: "simple", name: "Simple Paint", rate: 20, unit: "sq.ft" },
      ],
      furniture: [
        {
          id: "bed",
          name: "King Size Bed",
          price: 55000,
          quality: { basic: 25000, standard: 55000, premium: 120000 },
        },
        {
          id: "wardrobe",
          name: "Wardrobe (8x7)",
          price: 85000,
          quality: { basic: 45000, standard: 85000, premium: 180000 },
        },
        {
          id: "side_table",
          name: "Side Tables (Pair)",
          price: 12000,
          quality: { basic: 6000, standard: 12000, premium: 30000 },
        },
        {
          id: "dresser",
          name: "Dressing Table",
          price: 25000,
          quality: { basic: 12000, standard: 25000, premium: 55000 },
        },
        {
          id: "study_table",
          name: "Study Table",
          price: 18000,
          quality: { basic: 8000, standard: 18000, premium: 40000 },
        },
      ],
      electrical: [
        {
          id: "ceiling_light",
          name: "Ceiling Light",
          price: 5000,
          quality: { basic: 2000, standard: 5000, premium: 15000 },
        },
        {
          id: "bed_lights",
          name: "Bedside Lamps",
          price: 4000,
          quality: { basic: 1500, standard: 4000, premium: 12000 },
        },
        { id: "ac", name: "AC Installation Point", price: 3500, unit: "point" },
        {
          id: "fan",
          name: "Ceiling Fan",
          price: 5000,
          quality: { basic: 2000, standard: 5000, premium: 15000 },
        },
      ],
    },

    bathroom: {
      flooring: [
        { id: "ceramic", name: "Ceramic Tiles", rate: 60, unit: "sq.ft" },
        {
          id: "vitrified",
          name: "Anti-Skid Vitrified",
          rate: 90,
          unit: "sq.ft",
        },
        { id: "marble", name: "Marble Flooring", rate: 200, unit: "sq.ft" },
      ],
      walls: [
        { id: "ceramic", name: "Ceramic Wall Tiles", rate: 55, unit: "sq.ft" },
        { id: "designer", name: "Designer Tiles", rate: 120, unit: "sq.ft" },
        { id: "marble", name: "Marble Cladding", rate: 250, unit: "sq.ft" },
      ],
      ceiling: [
        { id: "pvc", name: "PVC False Ceiling", rate: 65, unit: "sq.ft" },
        { id: "paint", name: "Waterproof Paint", rate: 30, unit: "sq.ft" },
      ],
      fixtures: [
        {
          id: "toilet",
          name: "Western Toilet",
          price: 15000,
          quality: { basic: 6000, standard: 15000, premium: 45000 },
        },
        {
          id: "basin",
          name: "Wash Basin + Cabinet",
          price: 12000,
          quality: { basic: 5000, standard: 12000, premium: 35000 },
        },
        {
          id: "shower",
          name: "Rain Shower Set",
          price: 8000,
          quality: { basic: 3000, standard: 8000, premium: 25000 },
        },
        {
          id: "bathtub",
          name: "Bathtub",
          price: 35000,
          quality: { basic: 15000, standard: 35000, premium: 150000 },
        },
        {
          id: "geyser",
          name: "Geyser (25L)",
          price: 12000,
          quality: { basic: 6000, standard: 12000, premium: 25000 },
        },
        {
          id: "exhaust",
          name: "Exhaust Fan",
          price: 2500,
          quality: { basic: 1200, standard: 2500, premium: 6000 },
        },
        {
          id: "mirror",
          name: "LED Mirror",
          price: 8000,
          quality: { basic: 3000, standard: 8000, premium: 20000 },
        },
        {
          id: "accessories",
          name: "CP Accessories Set",
          price: 6000,
          quality: { basic: 2500, standard: 6000, premium: 18000 },
        },
      ],
      plumbing: [
        {
          id: "complete",
          name: "Complete Plumbing",
          price: 25000,
          quality: { basic: 15000, standard: 25000, premium: 45000 },
        },
        { id: "waterproofing", name: "Waterproofing", rate: 45, unit: "sq.ft" },
      ],
    },

    kitchen: {
      flooring: [
        {
          id: "vitrified",
          name: "Anti-Skid Vitrified",
          rate: 90,
          unit: "sq.ft",
        },
        { id: "granite", name: "Granite Flooring", rate: 150, unit: "sq.ft" },
      ],
      walls: [
        { id: "tiles", name: "Kitchen Wall Tiles", rate: 65, unit: "sq.ft" },
        { id: "glass", name: "Back-painted Glass", rate: 180, unit: "sq.ft" },
        { id: "designer", name: "Designer Tiles", rate: 120, unit: "sq.ft" },
      ],
      ceiling: [
        { id: "pop", name: "POP False Ceiling", rate: 75, unit: "sq.ft" },
        { id: "gypsum", name: "Gypsum Ceiling", rate: 95, unit: "sq.ft" },
      ],
      modular: [
        {
          id: "l_shape",
          name: "L-Shape Kitchen",
          rate: 1800,
          unit: "sq.ft",
          description: "Modular Kitchen",
        },
        {
          id: "u_shape",
          name: "U-Shape Kitchen",
          rate: 1800,
          unit: "sq.ft",
          description: "Modular Kitchen",
        },
        {
          id: "parallel",
          name: "Parallel Kitchen",
          rate: 1800,
          unit: "sq.ft",
          description: "Modular Kitchen",
        },
        {
          id: "straight",
          name: "Straight Kitchen",
          rate: 1600,
          unit: "sq.ft",
          description: "Modular Kitchen",
        },
      ],
      countertop: [
        { id: "granite", name: "Granite Countertop", rate: 250, unit: "sq.ft" },
        { id: "quartz", name: "Quartz Countertop", rate: 450, unit: "sq.ft" },
        { id: "marble", name: "Marble Countertop", rate: 350, unit: "sq.ft" },
        { id: "corian", name: "Corian Countertop", rate: 650, unit: "sq.ft" },
      ],
      appliances: [
        {
          id: "chimney",
          name: "Kitchen Chimney",
          price: 25000,
          quality: { basic: 12000, standard: 25000, premium: 55000 },
        },
        {
          id: "hob",
          name: "Built-in Hob",
          price: 18000,
          quality: { basic: 8000, standard: 18000, premium: 40000 },
        },
        {
          id: "sink",
          name: "Kitchen Sink",
          price: 8000,
          quality: { basic: 4000, standard: 8000, premium: 25000 },
        },
        {
          id: "ro",
          name: "RO Water Purifier",
          price: 15000,
          quality: { basic: 8000, standard: 15000, premium: 35000 },
        },
      ],
    },
  },

  // Renovation Additional Costs
  renovationCosts: {
    demolition: 35, // per sq.ft
    debris_removal: 15, // per sq.ft
    cleaning: 10, // per sq.ft
  },

  // Labor Charges (percentage of material cost)
  laborPercentage: {
    basic: 25,
    standard: 30,
    premium: 35,
    luxury: 40,
  },
};

// ============ ROOM TYPES CONFIG ============
const ROOM_TYPES = [
  {
    id: "living_room",
    name: "Living Room",
    icon: <Weekend />,
    defaultSize: 250,
  },
  { id: "bedroom", name: "Bedroom", icon: <Bed />, defaultSize: 150 },
  {
    id: "master_bedroom",
    name: "Master Bedroom",
    icon: <Bed />,
    defaultSize: 200,
  },
  { id: "bathroom", name: "Bathroom", icon: <Bathtub />, defaultSize: 50 },
  { id: "kitchen", name: "Kitchen", icon: <Kitchen />, defaultSize: 100 },
  {
    id: "dining_room",
    name: "Dining Room",
    icon: <Dining />,
    defaultSize: 120,
  },
  { id: "study_room", name: "Study Room", icon: <Work />, defaultSize: 100 },
  { id: "kids_room", name: "Kids Room", icon: <Bed />, defaultSize: 120 },
  { id: "pooja_room", name: "Pooja Room", icon: <Home />, defaultSize: 40 },
  { id: "balcony", name: "Balcony", icon: <Home />, defaultSize: 60 },
];

const QUALITY_LEVELS = [
  {
    id: "basic",
    name: "Basic",
    description: "Economy materials, standard finish",
  },
  {
    id: "standard",
    name: "Standard",
    description: "Good quality materials, professional finish",
  },
  {
    id: "premium",
    name: "Premium",
    description: "Premium materials, designer finish",
  },
  {
    id: "luxury",
    name: "Luxury",
    description: "Imported materials, bespoke design",
  },
];

const CITIES = [
  { id: "mumbai", name: "Mumbai" },
  { id: "delhi", name: "Delhi NCR" },
  { id: "bangalore", name: "Bangalore" },
  { id: "pune", name: "Pune" },
  { id: "hyderabad", name: "Hyderabad" },
  { id: "chennai", name: "Chennai" },
  { id: "kolkata", name: "Kolkata" },
  { id: "ahmedabad", name: "Ahmedabad" },
  { id: "jaipur", name: "Jaipur" },
  { id: "lucknow", name: "Lucknow" },
  { id: "other", name: "Other Cities" },
];

// ============ MAIN COMPONENT ============
const RoomCostEstimator = () => {
  // Step Management
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    "Basic Info",
    "Room Details",
    "Select Items",
    "Review Estimate",
  ];

  // Form State
  const [formData, setFormData] = useState({
    // Step 1 - Basic Info
    projectType: "new", // 'new' or 'renovation'
    roomType: "living_room",
    city: "mumbai",
    quality: "standard",

    // Step 2 - Room Details
    roomLength: 15,
    roomWidth: 12,
    roomHeight: 10,

    // Step 3 - Selected Items
    selectedFlooring: null,
    selectedWalls: null,
    selectedCeiling: null,
    selectedFurniture: [],
    selectedElectrical: [],
    selectedFixtures: [],
    selectedModular: null,
    selectedCountertop: null,
    selectedAppliances: [],
    selectedPlumbing: [],

    // Additional Options
    includeLabor: true,
    includeContingency: true,
    contingencyPercent: 10,

    // Renovation Specific
    includeDemolition: true,
    includeDebrisRemoval: true,
  });

  // Calculated Values
  const roomArea = useMemo(() => {
    return formData.roomLength * formData.roomWidth;
  }, [formData.roomLength, formData.roomWidth]);

  const wallArea = useMemo(() => {
    return 2 * (formData.roomLength + formData.roomWidth) * formData.roomHeight;
  }, [formData.roomLength, formData.roomWidth, formData.roomHeight]);

  const ceilingArea = useMemo(() => {
    return formData.roomLength * formData.roomWidth;
  }, [formData.roomLength, formData.roomWidth]);

  // Get room-specific items
  const getRoomItems = () => {
    const roomType = formData.roomType;
    // Map room types to their item categories
    if (roomType === "master_bedroom" || roomType === "kids_room") {
      return PRICING_DATA.roomItems.bedroom;
    }
    return (
      PRICING_DATA.roomItems[roomType] || PRICING_DATA.roomItems.living_room
    );
  };

  // Calculate Total Cost
  const calculateCost = useMemo(() => {
    const items = getRoomItems();
    const quality = formData.quality;
    const cityMultiplier = PRICING_DATA.cityMultipliers[formData.city];
    const roomMultiplier = PRICING_DATA.roomMultipliers[formData.roomType];

    let totalCost = 0;
    let breakdown = {
      flooring: 0,
      walls: 0,
      ceiling: 0,
      furniture: 0,
      electrical: 0,
      fixtures: 0,
      modular: 0,
      countertop: 0,
      appliances: 0,
      plumbing: 0,
      demolition: 0,
      labor: 0,
      contingency: 0,
    };

    // Flooring Cost
    if (formData.selectedFlooring && items.flooring) {
      const flooring = items.flooring.find(
        (f) => f.id === formData.selectedFlooring
      );
      if (flooring) {
        breakdown.flooring = flooring.rate * roomArea * cityMultiplier;
      }
    }

    // Walls Cost
    if (formData.selectedWalls && items.walls) {
      const walls = items.walls.find((w) => w.id === formData.selectedWalls);
      if (walls) {
        breakdown.walls = walls.rate * wallArea * cityMultiplier;
      }
    }

    // Ceiling Cost
    if (formData.selectedCeiling && items.ceiling) {
      const ceiling = items.ceiling.find(
        (c) => c.id === formData.selectedCeiling
      );
      if (ceiling) {
        breakdown.ceiling = ceiling.rate * ceilingArea * cityMultiplier;
      }
    }

    // Furniture Cost
    if (formData.selectedFurniture.length > 0 && items.furniture) {
      formData.selectedFurniture.forEach((itemId) => {
        const item = items.furniture.find((f) => f.id === itemId);
        if (item && item.quality) {
          breakdown.furniture += item.quality[quality] * cityMultiplier;
        }
      });
    }

    // Electrical Cost
    if (formData.selectedElectrical.length > 0 && items.electrical) {
      formData.selectedElectrical.forEach((itemId) => {
        const item = items.electrical.find((e) => e.id === itemId);
        if (item) {
          if (item.quality) {
            breakdown.electrical += item.quality[quality] * cityMultiplier;
          } else if (item.rate) {
            // For items with running feet rate (like cove lighting)
            breakdown.electrical +=
              item.rate *
              (formData.roomLength + formData.roomWidth) *
              2 *
              cityMultiplier;
          } else {
            breakdown.electrical += item.price * cityMultiplier;
          }
        }
      });
    }

    // Fixtures (Bathroom)
    if (formData.selectedFixtures.length > 0 && items.fixtures) {
      formData.selectedFixtures.forEach((itemId) => {
        const item = items.fixtures.find((f) => f.id === itemId);
        if (item && item.quality) {
          breakdown.fixtures += item.quality[quality] * cityMultiplier;
        }
      });
    }

    // Modular Kitchen
    if (formData.selectedModular && items.modular) {
      const modular = items.modular.find(
        (m) => m.id === formData.selectedModular
      );
      if (modular) {
        // Kitchen counter length calculation (approximate)
        const counterLength = (formData.roomLength + formData.roomWidth) * 0.6;
        const counterArea = counterLength * 2; // 2 feet depth
        breakdown.modular = modular.rate * counterArea * 10 * cityMultiplier; // 10 sq ft per running ft
      }
    }

    // Countertop
    if (formData.selectedCountertop && items.countertop) {
      const countertop = items.countertop.find(
        (c) => c.id === formData.selectedCountertop
      );
      if (countertop) {
        const counterLength = (formData.roomLength + formData.roomWidth) * 0.6;
        const counterArea = counterLength * 2;
        breakdown.countertop = countertop.rate * counterArea * cityMultiplier;
      }
    }

    // Appliances
    if (formData.selectedAppliances.length > 0 && items.appliances) {
      formData.selectedAppliances.forEach((itemId) => {
        const item = items.appliances.find((a) => a.id === itemId);
        if (item && item.quality) {
          breakdown.appliances += item.quality[quality] * cityMultiplier;
        }
      });
    }

    // Plumbing (Bathroom)
    if (formData.selectedPlumbing.length > 0 && items.plumbing) {
      formData.selectedPlumbing.forEach((itemId) => {
        const item = items.plumbing.find((p) => p.id === itemId);
        if (item) {
          if (item.quality) {
            breakdown.plumbing += item.quality[quality] * cityMultiplier;
          } else if (item.rate) {
            breakdown.plumbing += item.rate * roomArea * cityMultiplier;
          }
        }
      });
    }

    // Renovation Costs
    if (formData.projectType === "renovation") {
      if (formData.includeDemolition) {
        breakdown.demolition +=
          PRICING_DATA.renovationCosts.demolition * roomArea;
      }
      if (formData.includeDebrisRemoval) {
        breakdown.demolition +=
          PRICING_DATA.renovationCosts.debris_removal * roomArea;
        breakdown.demolition +=
          PRICING_DATA.renovationCosts.cleaning * roomArea;
      }
    }

    // Calculate subtotal before labor and contingency
    const materialCost = Object.values(breakdown).reduce(
      (sum, val) => sum + val,
      0
    );

    // Labor Cost
    if (formData.includeLabor) {
      const laborPercent = PRICING_DATA.laborPercentage[quality];
      breakdown.labor =
        (materialCost - breakdown.demolition) * (laborPercent / 100);
    }

    // Contingency
    if (formData.includeContingency) {
      const subtotal = materialCost + breakdown.labor;
      breakdown.contingency = subtotal * (formData.contingencyPercent / 100);
    }

    totalCost = Object.values(breakdown).reduce((sum, val) => sum + val, 0);

    return {
      total: Math.round(totalCost),
      breakdown: Object.fromEntries(
        Object.entries(breakdown).map(([key, val]) => [key, Math.round(val)])
      ),
      roomArea,
      wallArea,
      ceilingArea,
      perSqFtCost: Math.round(totalCost / roomArea),
    };
  }, [formData, roomArea, wallArea, ceilingArea]);

  // Handlers
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleArrayToggle = (field, itemId) => {
    setFormData((prev) => {
      const currentArray = prev[field];
      const newArray = currentArray.includes(itemId)
        ? currentArray.filter((id) => id !== itemId)
        : [...currentArray, itemId];
      return { ...prev, [field]: newArray };
    });
  };

  const handleNext = () => {
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setActiveStep(0);
    setFormData({
      projectType: "new",
      roomType: "living_room",
      city: "mumbai",
      quality: "standard",
      roomLength: 15,
      roomWidth: 12,
      roomHeight: 10,
      selectedFlooring: null,
      selectedWalls: null,
      selectedCeiling: null,
      selectedFurniture: [],
      selectedElectrical: [],
      selectedFixtures: [],
      selectedModular: null,
      selectedCountertop: null,
      selectedAppliances: [],
      selectedPlumbing: [],
      includeLabor: true,
      includeContingency: true,
      contingencyPercent: 10,
      includeDemolition: true,
      includeDebrisRemoval: true,
    });
  };

  // ============ RENDER FUNCTIONS ============

  // Step 1: Basic Info
  const renderBasicInfo = () => (
    <Grid container spacing={3}>
      {/* Project Type */}
      <Grid item xs={12}>
        <FormControl component="fieldset">
          <FormLabel component="legend" sx={{ mb: 2, fontWeight: "bold" }}>
            Project Type
          </FormLabel>
          <RadioGroup
            row
            value={formData.projectType}
            onChange={(e) => handleInputChange("projectType", e.target.value)}
          >
            <Paper
              elevation={formData.projectType === "new" ? 8 : 1}
              sx={{
                p: 3,
                mr: 2,
                cursor: "pointer",
                border:
                  formData.projectType === "new"
                    ? "2px solid #1976d2"
                    : "1px solid #ddd",
                borderRadius: 2,
                transition: "all 0.3s",
              }}
              onClick={() => handleInputChange("projectType", "new")}
            >
              <FormControlLabel
                value="new"
                control={<Radio />}
                label={
                  <Box>
                    <Typography variant="h6">🏠 New Room</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Fresh interior for new construction
                    </Typography>
                  </Box>
                }
              />
            </Paper>
            <Paper
              elevation={formData.projectType === "renovation" ? 8 : 1}
              sx={{
                p: 3,
                cursor: "pointer",
                border:
                  formData.projectType === "renovation"
                    ? "2px solid #1976d2"
                    : "1px solid #ddd",
                borderRadius: 2,
                transition: "all 0.3s",
              }}
              onClick={() => handleInputChange("projectType", "renovation")}
            >
              <FormControlLabel
                value="renovation"
                control={<Radio />}
                label={
                  <Box>
                    <Typography variant="h6">🔨 Renovation</Typography>
                    <Typography variant="body2" color="textSecondary">
                      Upgrade existing room interior
                    </Typography>
                  </Box>
                }
              />
            </Paper>
          </RadioGroup>
        </FormControl>
      </Grid>

      {/* Room Type Selection */}
      <Grid item xs={12}>
        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
          Select Room Type
        </Typography>
        <Grid container spacing={2}>
          {ROOM_TYPES.map((room) => (
            <Grid item xs={6} sm={4} md={3} key={room.id}>
              <Paper
                elevation={formData.roomType === room.id ? 8 : 1}
                sx={{
                  p: 2,
                  textAlign: "center",
                  cursor: "pointer",
                  border:
                    formData.roomType === room.id
                      ? "2px solid #1976d2"
                      : "1px solid #ddd",
                  borderRadius: 2,
                  transition: "all 0.3s",
                  "&:hover": { elevation: 4, borderColor: "#1976d2" },
                }}
                onClick={() => {
                  handleInputChange("roomType", room.id);
                  handleInputChange(
                    "roomLength",
                    Math.sqrt(room.defaultSize * 1.2)
                  );
                  handleInputChange(
                    "roomWidth",
                    Math.sqrt(room.defaultSize / 1.2)
                  );
                }}
              >
                <Box sx={{ fontSize: 40, mb: 1 }}>{room.icon}</Box>
                <Typography variant="body2" fontWeight="medium">
                  {room.name}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Grid>

      {/* City Selection */}
      <Grid item xs={12} md={6}>
        <FormControl fullWidth>
          <InputLabel>City</InputLabel>
          <Select
            value={formData.city}
            label="City"
            onChange={(e) => handleInputChange("city", e.target.value)}
          >
            {CITIES.map((city) => (
              <MenuItem key={city.id} value={city.id}>
                {city.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      {/* Quality Level */}
      <Grid item xs={12} md={6}>
        <FormControl fullWidth>
          <InputLabel>Quality Level</InputLabel>
          <Select
            value={formData.quality}
            label="Quality Level"
            onChange={(e) => handleInputChange("quality", e.target.value)}
          >
            {QUALITY_LEVELS.map((level) => (
              <MenuItem key={level.id} value={level.id}>
                <Box>
                  <Typography>{level.name}</Typography>
                  <Typography variant="caption" color="textSecondary">
                    {level.description}
                  </Typography>
                </Box>
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Grid>

      {/* Renovation Options */}
      {formData.projectType === "renovation" && (
        <Grid item xs={12}>
          <Alert severity="info" sx={{ mb: 2 }}>
            Renovation includes additional costs for demolition and cleanup
          </Alert>
          <FormGroup row>
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.includeDemolition}
                  onChange={(e) =>
                    handleInputChange("includeDemolition", e.target.checked)
                  }
                />
              }
              label="Include Demolition Work"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.includeDebrisRemoval}
                  onChange={(e) =>
                    handleInputChange("includeDebrisRemoval", e.target.checked)
                  }
                />
              }
              label="Include Debris Removal & Cleaning"
            />
          </FormGroup>
        </Grid>
      )}
    </Grid>
  );

  // Step 2: Room Details
  const renderRoomDetails = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Alert severity="info">
          Enter your room dimensions in feet. This helps us calculate accurate
          material quantities.
        </Alert>
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Room Length (feet)"
          type="number"
          value={formData.roomLength}
          onChange={(e) =>
            handleInputChange("roomLength", parseFloat(e.target.value) || 0)
          }
          InputProps={{
            inputProps: { min: 1, max: 100, step: 0.5 },
          }}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Room Width (feet)"
          type="number"
          value={formData.roomWidth}
          onChange={(e) =>
            handleInputChange("roomWidth", parseFloat(e.target.value) || 0)
          }
          InputProps={{
            inputProps: { min: 1, max: 100, step: 0.5 },
          }}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <TextField
          fullWidth
          label="Room Height (feet)"
          type="number"
          value={formData.roomHeight}
          onChange={(e) =>
            handleInputChange("roomHeight", parseFloat(e.target.value) || 0)
          }
          InputProps={{
            inputProps: { min: 8, max: 20, step: 0.5 },
          }}
        />
      </Grid>

      {/* Calculated Areas */}
      <Grid item xs={12}>
        <Paper sx={{ p: 3, bgcolor: "#f5f5f5" }}>
          <Typography variant="h6" gutterBottom>
            Calculated Areas
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={4}>
              <Box textAlign="center">
                <Typography variant="h4" color="primary">
                  {roomArea.toFixed(0)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Floor Area (sq.ft)
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box textAlign="center">
                <Typography variant="h4" color="primary">
                  {wallArea.toFixed(0)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Wall Area (sq.ft)
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={4}>
              <Box textAlign="center">
                <Typography variant="h4" color="primary">
                  {ceilingArea.toFixed(0)}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Ceiling Area (sq.ft)
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Grid>

      {/* Visual Room Preview */}
      <Grid item xs={12}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Room Preview
          </Typography>
          <Box
            sx={{
              width: "100%",
              maxWidth: 400,
              mx: "auto",
              position: "relative",
              paddingTop: `${
                (formData.roomWidth / formData.roomLength) * 100
              }%`,
              bgcolor: "#e3f2fd",
              border: "3px solid #1976d2",
              borderRadius: 1,
            }}
          >
            <Box
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
              }}
            >
              <Typography variant="h5">
                {formData.roomLength}' × {formData.roomWidth}'
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {roomArea.toFixed(0)} sq.ft
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );

  // Step 3: Select Items
  const renderSelectItems = () => {
    const items = getRoomItems();

    return (
      <Grid container spacing={3}>
        {/* Flooring */}
        {items.flooring && (
          <Grid item xs={12}>
            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <FormatPaint color="primary" />
                  <Typography variant="h6">Flooring</Typography>
                  {formData.selectedFlooring && (
                    <Chip
                      size="small"
                      color="success"
                      icon={<CheckCircle />}
                      label="Selected"
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.flooring.map((item) => (
                    <Grid item xs={6} md={4} key={item.id}>
                      <Paper
                        elevation={
                          formData.selectedFlooring === item.id ? 8 : 1
                        }
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border:
                            formData.selectedFlooring === item.id
                              ? "2px solid #4caf50"
                              : "1px solid #ddd",
                          borderRadius: 2,
                          transition: "all 0.3s",
                        }}
                        onClick={() =>
                          handleInputChange("selectedFlooring", item.id)
                        }
                      >
                        <Typography variant="subtitle2">{item.name}</Typography>
                        <Typography variant="h6" color="primary">
                          ₹{item.rate}/{item.unit}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          Est: ₹{(item.rate * roomArea).toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Walls */}
        {items.walls && (
          <Grid item xs={12}>
            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <FormatPaint color="primary" />
                  <Typography variant="h6">Walls</Typography>
                  {formData.selectedWalls && (
                    <Chip
                      size="small"
                      color="success"
                      icon={<CheckCircle />}
                      label="Selected"
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.walls.map((item) => (
                    <Grid item xs={6} md={4} key={item.id}>
                      <Paper
                        elevation={formData.selectedWalls === item.id ? 8 : 1}
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border:
                            formData.selectedWalls === item.id
                              ? "2px solid #4caf50"
                              : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleInputChange("selectedWalls", item.id)
                        }
                      >
                        <Typography variant="subtitle2">{item.name}</Typography>
                        <Typography variant="h6" color="primary">
                          ₹{item.rate}/{item.unit}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          Est: ₹{(item.rate * wallArea).toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Ceiling */}
        {items.ceiling && (
          <Grid item xs={12}>
            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Lightbulb color="primary" />
                  <Typography variant="h6">Ceiling</Typography>
                  {formData.selectedCeiling && (
                    <Chip
                      size="small"
                      color="success"
                      icon={<CheckCircle />}
                      label="Selected"
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.ceiling.map((item) => (
                    <Grid item xs={6} md={4} key={item.id}>
                      <Paper
                        elevation={formData.selectedCeiling === item.id ? 8 : 1}
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border:
                            formData.selectedCeiling === item.id
                              ? "2px solid #4caf50"
                              : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleInputChange("selectedCeiling", item.id)
                        }
                      >
                        <Typography variant="subtitle2">{item.name}</Typography>
                        <Typography variant="h6" color="primary">
                          ₹{item.rate}/{item.unit}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          Est: ₹{(item.rate * ceilingArea).toLocaleString()}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Furniture */}
        {items.furniture && (
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Chair color="primary" />
                  <Typography variant="h6">Furniture</Typography>
                  {formData.selectedFurniture.length > 0 && (
                    <Chip
                      size="small"
                      color="success"
                      label={`${formData.selectedFurniture.length} items`}
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <FormGroup>
                  <Grid container spacing={2}>
                    {items.furniture.map((item) => (
                      <Grid item xs={6} md={4} key={item.id}>
                        <Paper
                          elevation={
                            formData.selectedFurniture.includes(item.id) ? 8 : 1
                          }
                          sx={{
                            p: 2,
                            cursor: "pointer",
                            border: formData.selectedFurniture.includes(item.id)
                              ? "2px solid #4caf50"
                              : "1px solid #ddd",
                            borderRadius: 2,
                          }}
                          onClick={() =>
                            handleArrayToggle("selectedFurniture", item.id)
                          }
                        >
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={formData.selectedFurniture.includes(
                                  item.id
                                )}
                                onChange={() =>
                                  handleArrayToggle(
                                    "selectedFurniture",
                                    item.id
                                  )
                                }
                              />
                            }
                            label={
                              <Box>
                                <Typography variant="subtitle2">
                                  {item.name}
                                </Typography>
                                <Typography variant="h6" color="primary">
                                  ₹
                                  {item.quality[
                                    formData.quality
                                  ].toLocaleString()}
                                </Typography>
                              </Box>
                            }
                          />
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </FormGroup>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Electrical */}
        {items.electrical && (
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Lightbulb color="primary" />
                  <Typography variant="h6">Electrical & Lighting</Typography>
                  {formData.selectedElectrical.length > 0 && (
                    <Chip
                      size="small"
                      color="success"
                      label={`${formData.selectedElectrical.length} items`}
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.electrical.map((item) => (
                    <Grid item xs={6} md={4} key={item.id}>
                      <Paper
                        elevation={
                          formData.selectedElectrical.includes(item.id) ? 8 : 1
                        }
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border: formData.selectedElectrical.includes(item.id)
                            ? "2px solid #4caf50"
                            : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleArrayToggle("selectedElectrical", item.id)
                        }
                      >
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.selectedElectrical.includes(
                                item.id
                              )}
                            />
                          }
                          label={
                            <Box>
                              <Typography variant="subtitle2">
                                {item.name}
                              </Typography>
                              <Typography variant="h6" color="primary">
                                ₹
                                {(item.quality
                                  ? item.quality[formData.quality]
                                  : item.price || item.rate
                                ).toLocaleString()}
                                {item.unit && !item.quality && `/${item.unit}`}
                              </Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Bathroom Fixtures */}
        {items.fixtures && (
          <Grid item xs={12}>
            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Bathtub color="primary" />
                  <Typography variant="h6">Bathroom Fixtures</Typography>
                  {formData.selectedFixtures.length > 0 && (
                    <Chip
                      size="small"
                      color="success"
                      label={`${formData.selectedFixtures.length} items`}
                    />
                  )}
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.fixtures.map((item) => (
                    <Grid item xs={6} md={4} key={item.id}>
                      <Paper
                        elevation={
                          formData.selectedFixtures.includes(item.id) ? 8 : 1
                        }
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border: formData.selectedFixtures.includes(item.id)
                            ? "2px solid #4caf50"
                            : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleArrayToggle("selectedFixtures", item.id)
                        }
                      >
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.selectedFixtures.includes(
                                item.id
                              )}
                            />
                          }
                          label={
                            <Box>
                              <Typography variant="subtitle2">
                                {item.name}
                              </Typography>
                              <Typography variant="h6" color="primary">
                                ₹
                                {item.quality[
                                  formData.quality
                                ].toLocaleString()}
                              </Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Plumbing */}
        {items.plumbing && (
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Build color="primary" />
                  <Typography variant="h6">Plumbing</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.plumbing.map((item) => (
                    <Grid item xs={6} md={4} key={item.id}>
                      <Paper
                        elevation={
                          formData.selectedPlumbing.includes(item.id) ? 8 : 1
                        }
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border: formData.selectedPlumbing.includes(item.id)
                            ? "2px solid #4caf50"
                            : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleArrayToggle("selectedPlumbing", item.id)
                        }
                      >
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.selectedPlumbing.includes(
                                item.id
                              )}
                            />
                          }
                          label={
                            <Box>
                              <Typography variant="subtitle2">
                                {item.name}
                              </Typography>
                              <Typography variant="h6" color="primary">
                                {item.quality
                                  ? `₹${item.quality[
                                      formData.quality
                                    ].toLocaleString()}`
                                  : `₹${item.rate}/${item.unit}`}
                              </Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Modular Kitchen */}
        {items.modular && (
          <Grid item xs={12}>
            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Kitchen color="primary" />
                  <Typography variant="h6">Modular Kitchen</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.modular.map((item) => (
                    <Grid item xs={6} md={3} key={item.id}>
                      <Paper
                        elevation={formData.selectedModular === item.id ? 8 : 1}
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border:
                            formData.selectedModular === item.id
                              ? "2px solid #4caf50"
                              : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleInputChange("selectedModular", item.id)
                        }
                      >
                        <Typography variant="subtitle2">{item.name}</Typography>
                        <Typography variant="h6" color="primary">
                          ₹{item.rate}/{item.unit}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Countertop */}
        {items.countertop && (
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Build color="primary" />
                  <Typography variant="h6">Countertop</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.countertop.map((item) => (
                    <Grid item xs={6} md={3} key={item.id}>
                      <Paper
                        elevation={
                          formData.selectedCountertop === item.id ? 8 : 1
                        }
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border:
                            formData.selectedCountertop === item.id
                              ? "2px solid #4caf50"
                              : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleInputChange("selectedCountertop", item.id)
                        }
                      >
                        <Typography variant="subtitle2">{item.name}</Typography>
                        <Typography variant="h6" color="primary">
                          ₹{item.rate}/{item.unit}
                        </Typography>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Kitchen Appliances */}
        {items.appliances && (
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Kitchen color="primary" />
                  <Typography variant="h6">Kitchen Appliances</Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  {items.appliances.map((item) => (
                    <Grid item xs={6} md={3} key={item.id}>
                      <Paper
                        elevation={
                          formData.selectedAppliances.includes(item.id) ? 8 : 1
                        }
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          border: formData.selectedAppliances.includes(item.id)
                            ? "2px solid #4caf50"
                            : "1px solid #ddd",
                          borderRadius: 2,
                        }}
                        onClick={() =>
                          handleArrayToggle("selectedAppliances", item.id)
                        }
                      >
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={formData.selectedAppliances.includes(
                                item.id
                              )}
                            />
                          }
                          label={
                            <Box>
                              <Typography variant="subtitle2">
                                {item.name}
                              </Typography>
                              <Typography variant="h6" color="primary">
                                ₹
                                {item.quality[
                                  formData.quality
                                ].toLocaleString()}
                              </Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </AccordionDetails>
            </Accordion>
          </Grid>
        )}

        {/* Additional Options */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Additional Options
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.includeLabor}
                      onChange={(e) =>
                        handleInputChange("includeLabor", e.target.checked)
                      }
                    />
                  }
                  label={
                    <Box>
                      <Typography>Include Labor Charges</Typography>
                      <Typography variant="caption" color="textSecondary">
                        {PRICING_DATA.laborPercentage[formData.quality]}% of
                        material cost
                      </Typography>
                    </Box>
                  }
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formData.includeContingency}
                      onChange={(e) =>
                        handleInputChange(
                          "includeContingency",
                          e.target.checked
                        )
                      }
                    />
                  }
                  label="Include Contingency Buffer"
                />
                {formData.includeContingency && (
                  <Box sx={{ mt: 1, px: 2 }}>
                    <Typography variant="caption">
                      Contingency: {formData.contingencyPercent}%
                    </Typography>
                    <Slider
                      value={formData.contingencyPercent}
                      onChange={(e, val) =>
                        handleInputChange("contingencyPercent", val)
                      }
                      min={5}
                      max={20}
                      step={1}
                      marks={[
                        { value: 5, label: "5%" },
                        { value: 10, label: "10%" },
                        { value: 15, label: "15%" },
                        { value: 20, label: "20%" },
                      ]}
                    />
                  </Box>
                )}
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    );
  };

  // Step 4: Review Estimate
  const renderReviewEstimate = () => {
    const items = getRoomItems();
    const roomInfo = ROOM_TYPES.find((r) => r.id === formData.roomType);
    const cityInfo = CITIES.find((c) => c.id === formData.city);
    const qualityInfo = QUALITY_LEVELS.find((q) => q.id === formData.quality);

    return (
      <Grid container spacing={3}>
        {/* Summary Card */}
        <Grid item xs={12}>
          <Paper
            sx={{
              p: 4,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              borderRadius: 3,
            }}
          >
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="overline">Estimated Total Cost</Typography>
                <Typography variant="h2" fontWeight="bold">
                  ₹{calculateCost.total.toLocaleString()}
                </Typography>
                <Typography variant="h6" sx={{ opacity: 0.9 }}>
                  ₹{calculateCost.perSqFtCost}/sq.ft
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                  <Chip
                    label={roomInfo?.name}
                    sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
                  />
                  <Chip
                    label={
                      formData.projectType === "new"
                        ? "New Interior"
                        : "Renovation"
                    }
                    sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
                  />
                  <Chip
                    label={qualityInfo?.name}
                    sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
                  />
                  <Chip
                    label={cityInfo?.name}
                    sx={{ bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
                  />
                </Box>
                <Box sx={{ mt: 2 }}>
                  <Typography variant="body2">
                    Room Size: {formData.roomLength}' × {formData.roomWidth}' ={" "}
                    {roomArea} sq.ft
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        {/* Cost Breakdown Table */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              <Calculate sx={{ mr: 1, verticalAlign: "middle" }} />
              Cost Breakdown
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <strong>Category</strong>
                    </TableCell>
                    <TableCell>
                      <strong>Details</strong>
                    </TableCell>
                    <TableCell align="right">
                      <strong>Amount (₹)</strong>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {calculateCost.breakdown.flooring > 0 && (
                    <TableRow>
                      <TableCell>Flooring</TableCell>
                      <TableCell>
                        {
                          items.flooring?.find(
                            (f) => f.id === formData.selectedFlooring
                          )?.name
                        }
                        <Typography
                          variant="caption"
                          display="block"
                          color="textSecondary"
                        >
                          {roomArea} sq.ft
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.flooring.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.walls > 0 && (
                    <TableRow>
                      <TableCell>Walls</TableCell>
                      <TableCell>
                        {
                          items.walls?.find(
                            (w) => w.id === formData.selectedWalls
                          )?.name
                        }
                        <Typography
                          variant="caption"
                          display="block"
                          color="textSecondary"
                        >
                          {wallArea} sq.ft
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.walls.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.ceiling > 0 && (
                    <TableRow>
                      <TableCell>Ceiling</TableCell>
                      <TableCell>
                        {
                          items.ceiling?.find(
                            (c) => c.id === formData.selectedCeiling
                          )?.name
                        }
                        <Typography
                          variant="caption"
                          display="block"
                          color="textSecondary"
                        >
                          {ceilingArea} sq.ft
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.ceiling.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.furniture > 0 && (
                    <TableRow>
                      <TableCell>Furniture</TableCell>
                      <TableCell>
                        {formData.selectedFurniture.length} items
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.furniture.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.electrical > 0 && (
                    <TableRow>
                      <TableCell>Electrical & Lighting</TableCell>
                      <TableCell>
                        {formData.selectedElectrical.length} items
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.electrical.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.fixtures > 0 && (
                    <TableRow>
                      <TableCell>Bathroom Fixtures</TableCell>
                      <TableCell>
                        {formData.selectedFixtures.length} items
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.fixtures.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.modular > 0 && (
                    <TableRow>
                      <TableCell>Modular Kitchen</TableCell>
                      <TableCell>
                        {
                          items.modular?.find(
                            (m) => m.id === formData.selectedModular
                          )?.name
                        }
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.modular.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.countertop > 0 && (
                    <TableRow>
                      <TableCell>Countertop</TableCell>
                      <TableCell>
                        {
                          items.countertop?.find(
                            (c) => c.id === formData.selectedCountertop
                          )?.name
                        }
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.countertop.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.appliances > 0 && (
                    <TableRow>
                      <TableCell>Kitchen Appliances</TableCell>
                      <TableCell>
                        {formData.selectedAppliances.length} items
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.appliances.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.plumbing > 0 && (
                    <TableRow>
                      <TableCell>Plumbing</TableCell>
                      <TableCell>
                        {formData.selectedPlumbing.length} items
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.plumbing.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.demolition > 0 && (
                    <TableRow sx={{ bgcolor: "#fff3e0" }}>
                      <TableCell>Renovation Work</TableCell>
                      <TableCell>
                        Demolition, Debris Removal & Cleaning
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.demolition.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  <TableRow sx={{ bgcolor: "#f5f5f5" }}>
                    <TableCell colSpan={2}>
                      <strong>Subtotal (Materials)</strong>
                    </TableCell>
                    <TableCell align="right">
                      <strong>
                        {(
                          calculateCost.total -
                          calculateCost.breakdown.labor -
                          calculateCost.breakdown.contingency
                        ).toLocaleString()}
                      </strong>
                    </TableCell>
                  </TableRow>

                  {calculateCost.breakdown.labor > 0 && (
                    <TableRow>
                      <TableCell>Labor Charges</TableCell>
                      <TableCell>
                        {PRICING_DATA.laborPercentage[formData.quality]}% of
                        material cost
                      </TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.labor.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  {calculateCost.breakdown.contingency > 0 && (
                    <TableRow>
                      <TableCell>Contingency Buffer</TableCell>
                      <TableCell>{formData.contingencyPercent}%</TableCell>
                      <TableCell align="right">
                        {calculateCost.breakdown.contingency.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  )}

                  <TableRow sx={{ bgcolor: "#e8f5e9" }}>
                    <TableCell colSpan={2}>
                      <Typography variant="h6">GRAND TOTAL</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="h6" color="primary">
                        ₹{calculateCost.total.toLocaleString()}
                      </Typography>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Project Summary Sidebar */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Project Summary
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Room Type
              </Typography>
              <Typography variant="body1">{roomInfo?.name}</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Project Type
              </Typography>
              <Typography variant="body1">
                {formData.projectType === "new" ? "New Interior" : "Renovation"}
              </Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Quality Level
              </Typography>
              <Typography variant="body1">{qualityInfo?.name}</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Location
              </Typography>
              <Typography variant="body1">{cityInfo?.name}</Typography>
            </Box>

            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                Room Dimensions
              </Typography>
              <Typography variant="body1">
                {formData.roomLength}' × {formData.roomWidth}' ×{" "}
                {formData.roomHeight}'
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="textSecondary">
                Total Area
              </Typography>
              <Typography variant="body1">{roomArea} sq.ft</Typography>
            </Box>
          </Paper>

          {/* Action Buttons */}
          <Paper sx={{ p: 3 }}>
            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={<Download />}
              sx={{ mb: 2 }}
              onClick={() => {
                // Implement PDF download
                console.log("Download PDF");
              }}
            >
              Download Estimate PDF
            </Button>

            <Button
              fullWidth
              variant="outlined"
              size="large"
              startIcon={<Share />}
              sx={{ mb: 2 }}
              onClick={() => {
                // Implement share functionality
                console.log("Share estimate");
              }}
            >
              Share Estimate
            </Button>

            <Button fullWidth variant="text" onClick={handleReset}>
              Start New Estimate
            </Button>
          </Paper>

          {/* Disclaimer */}
          <Alert severity="info" sx={{ mt: 2 }}>
            <Typography variant="caption">
              This is an approximate estimate based on current market rates.
              Actual costs may vary based on site conditions, material
              availability, and other factors. Get a detailed quote from our
              experts for accurate pricing.
            </Typography>
          </Alert>
        </Grid>
      </Grid>
    );
  };

  // ============ MAIN RENDER ============
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", p: 3 }}>
      {/* Header */}
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          🏠 Room Interior Cost Estimator
        </Typography>
        <Typography variant="subtitle1" color="textSecondary">
          Get instant cost estimates for your room interior project
        </Typography>
      </Box>

      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Live Cost Preview */}
      {activeStep > 0 && activeStep < 3 && (
        <Paper
          sx={{
            p: 2,
            mb: 3,
            bgcolor: "#e8f5e9",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="h6">💰 Running Estimate:</Typography>
          <Typography variant="h5" color="primary" fontWeight="bold">
            ₹{calculateCost.total.toLocaleString()}
          </Typography>
        </Paper>
      )}

      {/* Step Content */}
      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ p: 4 }}>
          {activeStep === 0 && renderBasicInfo()}
          {activeStep === 1 && renderRoomDetails()}
          {activeStep === 2 && renderSelectItems()}
          {activeStep === 3 && renderReviewEstimate()}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Button
          disabled={activeStep === 0}
          onClick={handleBack}
          variant="outlined"
          size="large"
        >
          Back
        </Button>

        {activeStep < steps.length - 1 ? (
          <Button onClick={handleNext} variant="contained" size="large">
            Next
          </Button>
        ) : (
          <Button
            onClick={handleReset}
            variant="contained"
            color="success"
            size="large"
          >
            Create New Estimate
          </Button>
        )}
      </Box>
    </Box>
  );
};

export default RoomCostEstimator;
