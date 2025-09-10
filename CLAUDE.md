# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This repository contains a vintage DOS business simulation game from Reality Development Corp called "Business Simulator". The game is a multi-level strategic business management simulation where players act as CEO of a robotics startup company competing against major electronics corporations.

## Repository Structure

```
DOS/BSIM/
├── BS.EXE              # Main executable (MS-DOS)
├── BS.OVL              # Primary overlay file
├── BS*.OVL             # Specialized overlay modules (data, disk, graphics)
├── CLEAR.EXE           # Screen clearing utility
├── ATTRIB.DAT          # Game attributes data
├── INTRO.TXT           # Game introduction text
├── BS.PIF              # Windows Program Information File
├── *.BS                # Scenario/save files (10 different scenarios)
├── HELP/               # Context-sensitive help files (HELP.1-18)
├── MEMO/               # In-game memo files (MEMO.1-20)
└── TUTCON/             # Tutorial and console files
    ├── TUTS.CON        # Tutorial content (118KB)
    ├── TMASTER.DEX     # Tutorial master index
    └── TUTMAP.*        # Tutorial mapping files
```

## Game Architecture

The simulation operates using a modular overlay system:
- **BS.EXE**: Main program loader and core engine
- **BS.OVL**: Primary game logic and simulation engine
- **BSDATA.OVL**: Data processing and storage routines
- **BSDISK.OVL**: File I/O and save/load functionality  
- **BSGRAPH.OVL**: Graphics and display management

## Game Features

The simulation includes five progressive difficulty levels with the following core systems:
- Business decision making interface
- Financial reporting and analysis
- Market competition simulation
- Tutorial system with contextual help
- Save/load functionality for game sessions
- Consulting, analysis, and advisory features

Key game modes accessible via keyboard shortcuts:
- `[C]` Consulting - Expert business advice
- `[T]` Tutorial - Business terminology and concepts
- `[A]` Analysis - Competitive status evaluation
- `[F1]` Help - Context-sensitive assistance

## Scenario Files

The game includes 10 pre-built business scenarios:
- DEFEND.BS, INNOVATE.BS, LOWCOST.BS
- M1.BS through M4.BS (progressive difficulty levels)
- ORGASM.BS, PREMIUM.BS, SURVIVE.BS

## Running the Application

This is a legacy DOS application that requires:
- DOS environment or DOS emulator (DOSBox recommended)
- 16-bit x86 compatible system
- VGA graphics capability
- Standard keyboard input

Launch with: `BS.EXE` from the BSIM directory

## File Formats

- `.EXE` - DOS executable files
- `.OVL` - Binary overlay data files
- `.BS` - Binary game scenario/save files (9,082 bytes each)
- `.PIF` - Windows Program Information File for compatibility
- `.DAT` - Binary game data
- `.CON` - Tutorial content data
- `.DEX` - Index files for tutorials
- Numbered files (HELP.*, MEMO.*, TUTMAP.*) - Sequential content modules

## Development Context

This is a preserved vintage business simulation from the late 1980s/early 1990s, representing educational software used in corporate training and business schools. The codebase demonstrates classic DOS programming patterns with overlay-based memory management and modular file organization typical of that era.