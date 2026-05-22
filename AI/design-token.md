Blockstudio Presentation: Design System & Tokens Spec

This document details the design system, specific token variables, and structural design choices used in the Blockstudio Technical Presentation.

1. Type of Design (Aesthetic Direction)

Design Genre: "Cyber Slate" / Developer-Centric Modern Dark Mode

Target Audience: WordPress developers, front-end engineers, product managers, and agency owners.

Core Philosophy: Minimalist, high-contrast, futuristic, and highly readable. The design mimics the dark-themed IDEs (Integrated Development Environments) that engineers use daily, inducing immediate familiarity and professional credibility. It avoids unnecessary decorative noise, using glowing accents and structured grid layouts to direct focus directly to the technical value-add.

2. Color Tokens (Palette Spec)

These color tokens establish depth, focus, hierarchy, and semantic state feedback (for SWOT/alerts).

Token Name

Token Variable

Hex/RGBA Value

Semantic Role & Psychology

Deep Background

--bg-deep

#050505

Jet cosmic black. Eliminates glare, maximizes contrast for text, and creates a boundless canvas.

Card / Panel BG

--bg-card

#121212

Dark gray. Creates a clear layered visual hierarchy ("elevation") above the deep background.

Electric Accent

--accent

#00A3FF

High-voltage neon blue. Attracts attention to keywords, active points, and headings.

Main Text

--text-main

#F5F5F5

Off-white. Offers maximum readability on dark backgrounds without causing eye strain.

Muted Text

--text-dim

#A0A0A0

Medium gray. Used for secondary body text, subtitles, and descriptions to guide hierarchy.

Electric Glow

--accent-glow

rgba(0, 163, 255, 0.3)

Soft radial wash. Provides a high-tech "ambient glow" originating from behind the cards.

Positive State

N/A (SWOT)

#00FF9C

Cyber emerald green. Highlights strengths and achievements.

Warning State

N/A (SWOT)

#FFCC00

Warning amber/gold. Flags structural weaknesses in a non-alarmist way.

Danger State

N/A (SWOT)

#FF4B4B

Neon Crimson red. Calls out critical threats and security vulnerabilities.

3. Typography Tokens

The typography balance utilizes two Google Fonts to bridge high-end editorial layouts with professional engineering workflows.

Primary Font: Urbanist (Sans-Serif)

Role: High-impact slides, slide headings, core numbers, titles.

Characteristics: Geometric, clean, open-aperture, and modern.

Hierarchy Tokens:

Title Slide Main Header: 84px | Bold (700) | Letter-spacing: normal

Slide Title: 48px | Bold (700) | Text-transform: uppercase | Letter-spacing: -1px

Standard Headings: 28px | Semi-Bold (600)

Technical Font: Azeret Mono (Monospace)

Role: Terminal commands, code snippets, metadata labels, structural charts, and sub-titles.

Characteristics: Clean, highly legible, tech-inspired character widths.

Hierarchy Tokens:

Sub-labels & Kickers: 18px - 24px | Regular (400) | Monospaced line spacing

Code Blocks: 14px - 16px | Font-weight: 500

4. Spacing, Elevation, and Border Tokens

To keep slides looking neat and consistently structured, we use strict sizing increments.

Slide Dimensions (Aspect Ratio): 1280px x 720px (Standard 16:9 widescreen presentation ratio).

Inner Container Padding: 60px margin/padding on all sides to establish a consistent, breathing "safe zone".

Gutter Grid Spacing:

Standard columns gap: 60px

Card-to-card gap: 30px

Card Border Radius: 20px (Smooth, modern rounded corners).

Panel Borders: 1px solid #222 or 1px solid #333 (Thin, subtle separators that mimic code editor windows).

5. Layout and Interactive Structures

The slide system uses four distinct layout architectures to prevent visual fatigue during your talk:

The Core Split (Two-Column): Text and data lists occupy the left 50%, while a high-fidelity image or code editor mock-up occupies the right 50% in a dedicated --bg-card wrapper.

The Triple-Grid (Tiled Text): Ideal for breaking down lists of three (such as core file types or main features). Items are placed side-by-side inside elevated cards.

The Data Table: Simple, two-column row matrices using the --bg-card background to explain file structure setups without messy nested list formats.

Hero Transitions (Section Introductions): Full cosmic-black background layout focusing strictly on a stark section number (e.g., 01.) and title to give the audience a logical mental break before starting the next topic.