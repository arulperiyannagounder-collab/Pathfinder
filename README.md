# PathFinder

### AI-Powered Personalized Learning Path Recommender

> **Find your gaps. Follow the right path. Learn with purpose.**

PathFinder is a personalized learning path recommendation system designed to help students and self-learners move from their **current skill level** toward a **specific learning or career goal**.

Instead of showing a long list of courses, PathFinder first understands the learner's current knowledge, identifies the skills required for the target goal, finds the important gaps, and then creates a structured learning path based on prerequisites, available study time, and learning preferences.

The system also explains why a resource was recommended and can adapt the path when the learner struggles with a topic or changes their available study time.

---

## The Problem

Online learning has made educational content easily available, but this has created another problem: **too many choices and too little direction**.

A learner who wants to become a Machine Learning Engineer may find hundreds of:

* courses,
* YouTube playlists,
* documentation pages,
* projects,
* books,
* coding exercises,
* certifications.

The difficult question is no longer:

> "Can I find a resource?"

It is:

> **"What should I learn first, what can I skip, and how do I build a realistic sequence from where I am now?"**

PathFinder focuses on this problem.

---

# What PathFinder Does

PathFinder creates a personalized path through five main steps:

```text
Learner Profile
      ↓
Target Goal
      ↓
Skill Gap Analysis
      ↓
Personalized Learning Path
      ↓
Progress + Adaptation
```

For example, a learner may enter:

> "I know basic Python and some machine learning. I want to learn computer vision in six months and can study around 8 hours per week."

PathFinder can turn this into:

```text
Python Foundations
        ↓
NumPy
        ↓
Machine Learning Basics
        ↓
Deep Learning Foundations
        ↓
PyTorch
        ↓
Computer Vision
        ↓
Mini Project
        ↓
Capstone Project
```

The exact path depends on the learner's starting skills and selected goal.

---

# Core Features

## 1. Conversational Goal Intake

The learner can describe their background and goal using natural language.

Example:

```text
I am a second-year student.
I know Python basics.
I have some knowledge of ML.
I want to become a Computer Vision Engineer.
I can spend 8 hours per week.
```

PathFinder extracts useful profile information such as:

* current skills,
* approximate proficiency,
* target role,
* available time,
* preferred learning format,
* target timeline.

The assistant can also ask additional questions when required.

---

# 2. Learner Profile

The system maintains a structured learner profile.

Example:

| Skill            | Current Level |
| ---------------- | ------------: |
| Python           |           70% |
| NumPy            |           45% |
| Machine Learning |           35% |
| Deep Learning    |           15% |
| PyTorch          |            0% |
| OpenCV           |            0% |

The values can initially come from user input and can later be updated through quizzes or milestone completion.

The goal is not to claim perfect skill measurement.

Instead, PathFinder provides a **useful working estimate** that can improve as more learner evidence becomes available.

---

# 3. Target Role / Goal Profile

PathFinder includes predefined target roles with expected skill requirements.

Example:

### Computer Vision Engineer

```text
Python              Required: 80%
NumPy               Required: 65%
Machine Learning    Required: 70%
Deep Learning       Required: 75%
PyTorch             Required: 70%
OpenCV              Required: 65%
Projects            Required: 70%
```

These requirements are used as a reference profile for the skill-gap engine.

The prototype can initially support a small set of curated roles rather than attempting to model the entire job market.

---

# 4. Skill Gap Analysis

PathFinder compares:

```text
Current Skill Level
        vs.
Target Skill Requirement
```

Example:

| Skill         | Current | Target | Gap |
| ------------- | ------: | -----: | --: |
| Python        |     70% |    80% | 10% |
| NumPy         |     45% |    65% | 20% |
| ML            |     35% |    70% | 35% |
| Deep Learning |     15% |    75% | 60% |
| PyTorch       |      0% |    70% | 70% |
| OpenCV        |      0% |    65% | 65% |

The system then prioritizes the important gaps.

For example:

```text
High Priority
→ PyTorch
→ Deep Learning

Medium Priority
→ Machine Learning
→ OpenCV

Low Priority
→ Python refinement
```

The prioritization takes into account factors such as:

* size of the gap,
* role importance,
* prerequisites,
* estimated learning effort.

---

# 5. Personalized Resource Recommendation

PathFinder recommends learning resources based on the learner's gaps rather than simply searching by keyword.

The initial resource dataset can contain a practical mix of:

* courses,
* documentation,
* tutorials,
* projects,
* quizzes,
* practice tasks.

Each resource includes structured metadata such as:

```json
{
  "title": "PyTorch Basics",
  "type": "course",
  "skills": ["PyTorch", "Deep Learning"],
  "difficulty": "Beginner",
  "estimated_hours": 10,
  "format": "video",
  "prerequisites": ["Python", "NumPy"]
}
```

The recommendation engine considers:

* skill match,
* difficulty,
* prerequisites,
* available study time,
* learning preference.

---

# 6. Hybrid Recommendation Engine

PathFinder combines **rule-based filtering and semantic similarity**.

### Step 1 — Deterministic filtering

Remove resources that do not fit the learner.

For example:

```text
Learner Level = Beginner

Resource:
Advanced Reinforcement Learning
```

This should not be highly recommended simply because it contains the word "machine learning".

### Step 2 — Semantic retrieval

Relevant resources can be retrieved using embeddings and vector similarity.

This allows the system to identify conceptually related resources instead of relying only on exact words.

### Step 3 — Recommendation score

The prototype can use a transparent weighted score such as:

```text
Recommendation Score =
0.35 × Skill Match
+ 0.25 × Prerequisite Fit
+ 0.20 × Difficulty Fit
+ 0.10 × Time Fit
+ 0.10 × Preference Fit
```

The weights can be adjusted during experimentation.

---

# 7. Dependency-Aware Learning Path

A major part of PathFinder is that the output is not just a list.

It is an **ordered learning path based on prerequisites**.

Example:

```text
Python
   ↓
NumPy
   ↓
Machine Learning
   ↓
Deep Learning
   ↓
PyTorch
   ↓
Computer Vision
   ↓
Object Detection
   ↓
Capstone Project
```

Some topics can also exist as parallel branches when there is no strict dependency.

The roadmap is represented as a directed graph.

---

# 8. Interactive Roadmap

The frontend visualizes the generated path as an interactive node graph.

Each node can show:

* title,
* skill,
* estimated hours,
* prerequisites,
* recommended resources,
* completion state.

Example states:

```text
LOCKED
AVAILABLE
IN PROGRESS
COMPLETED
NEEDS REVIEW
```

This makes the learning sequence easier to understand than a normal course list.

---

# 9. Explainable Recommendations

Every recommended resource should have a simple explanation.

Example:

### Why is this recommended?

```text
Skill Gap
You currently have a large gap in PyTorch.

Prerequisite Match
You already have the required Python foundation.

Difficulty Match
This resource is suitable for your current level.

Time Match
Estimated workload fits your weekly study plan.
```

The explanation is generated from actual recommendation metadata.

The system should avoid creating arbitrary AI explanations that are not supported by the underlying data.

---

# 10. Time-Aware Planning

The learner can specify:

```text
Weekly availability: 8 hours
Target timeline: 6 months
```

PathFinder estimates how milestones can fit into that schedule.

Example:

```text
Python                8 hours
NumPy                10 hours
ML Basics            18 hours
Deep Learning        24 hours
PyTorch              20 hours
Computer Vision      22 hours
Projects             30 hours
```

The system can convert the estimated workload into a simple weekly learning schedule.

---

# 11. "I'm Struggling" Adaptation

Learning does not always go according to plan.

PathFinder therefore includes a simple adaptive mechanism.

A learner can select:

> **I'm struggling with this**

For example:

```text
Current milestone:
PyTorch

Quiz score:
42%

Feedback:
"This topic is difficult."
```

The system checks the milestone's prerequisites and can generate a smaller remediation path such as:

```text
NumPy Refresher
      ↓
Tensor Basics
      ↓
Simple PyTorch Exercises
      ↓
PyTorch Fundamentals
```

The goal is to help the learner recover instead of simply recommending a completely different roadmap.

---

# 12. Progress Tracking

The dashboard tracks practical learner progress.

Example:

```text
Overall Progress
██████████░░░░░░ 58%

Completed Milestones
6 / 10

Current Milestone
PyTorch Fundamentals

Weekly Goal
6 / 8 hours
```

The prototype can also show changes in estimated skill confidence after completed assessments or milestones.

---

# 13. Simple Skill Evidence

PathFinder can optionally associate evidence with a milestone.

Examples:

* quiz score,
* completed practice task,
* mini project,
* self-assessment.

Example:

```text
PyTorch

Course:
Completed

Quiz:
76%

Practice:
Completed

Current Confidence:
68%
```

This is intended as a **prototype confidence estimate**, not a formal certification or professional skill assessment.

---

# 14. What-If Study Planning

Learners can adjust their available study time.

Example:

```text
Current:
8 hours/week

Estimated completion:
22 weeks
```

Change to:

```text
12 hours/week
```

PathFinder recalculates the estimated timeline.

This lets the learner understand how realistic their target is under different time constraints.

---

# 15. AI Learning Assistant

The assistant is aware of the learner's current roadmap and can answer questions such as:

> Why is PyTorch locked?

> Why do I need NumPy first?

> Which skill should I focus on this week?

> Can I finish the current path with 5 hours per week?

> Give me an easier resource for this topic.

The assistant is intended to support the learning path rather than act as a standalone general chatbot.

---

# End-to-End Workflow

```text
                    PATHFINDER

                 Learner Input
                       ↓
                Profile Creation
                       ↓
                  Target Goal
                       ↓
               Skill Gap Analysis
                       ↓
             Priority Gap Detection
                       ↓
             Resource Recommendation
                       ↓
          Dependency-Aware Path Generator
                       ↓
              Interactive Roadmap
                       ↓
             Learn / Practice / Quiz
                       ↓
                 Progress Update
                       ↓
              ┌────────┴────────┐
              │                 │
           Progress         Struggling
              │                 │
              │                 ↓
              │          Remediation Path
              │                 │
              └────────┬────────┘
                       ↓
                Updated Learning Path
```

---

# System Architecture

```text
┌─────────────────────────────────────────────┐
│                Next.js Frontend             │
│                                             │
│ Onboarding │ Analysis │ Roadmap │ Dashboard│
│                                             │
│ Tailwind │ React Flow │ Recharts            │
└─────────────────────┬───────────────────────┘
                      │
                      │ REST API
                      ▼
┌─────────────────────────────────────────────┐
│                 FastAPI                     │
│                                             │
│ Profile Engine                              │
│ Skill Gap Engine                            │
│ Recommendation Engine                       │
│ Path Generator                              │
│ Adaptation Engine                           │
│ Explainability                              │
└──────────────┬─────────────────┬────────────┘
               │                 │
               ▼                 ▼
        ┌─────────────┐   ┌─────────────────┐
        │   SQLite    │   │ Vector Search   │
        │             │   │                 │
        │ Profiles    │   │ Resources       │
        │ Skills      │   │ Embeddings      │
        │ Paths       │   │                 │
        │ Progress    │   │ FAISS / Chroma  │
        └─────────────┘   └────────┬────────┘
                                   │
                                   ▼
                            ┌─────────────┐
                            │ LLM Provider│
                            │             │
                            │ Gemini      │
                            └─────────────┘
```

---

# Technology Stack

| Layer                 | Technology     |
| --------------------- | -------------- |
| Frontend              | Next.js        |
| Language              | TypeScript     |
| Styling               | Tailwind CSS   |
| UI Animation          | Framer Motion  |
| Roadmap Visualization | React Flow     |
| Charts                | Recharts       |
| Backend               | FastAPI        |
| Language              | Python         |
| Database              | SQLite         |
| ORM                   | SQLAlchemy     |
| Vector Search         | FAISS / Chroma |
| AI                    | Gemini API     |
| Validation            | Pydantic       |

The exact libraries may change during development based on implementation needs.

---

# Project Structure

```text
pathfinder/
│
├── frontend/
│   ├── app/
│   │   ├── onboarding/
│   │   ├── dashboard/
│   │   ├── analysis/
│   │   ├── roadmap/
│   │   └── assistant/
│   │
│   ├── components/
│   │   ├── chat/
│   │   ├── roadmap/
│   │   ├── dashboard/
│   │   ├── skills/
│   │   └── ui/
│   │
│   ├── lib/
│   └── types/
│
├── backend/
│   ├── api/
│   ├── engines/
│   │   ├── profiling_engine.py
│   │   ├── skill_gap_engine.py
│   │   ├── recommendation_engine.py
│   │   ├── path_generator.py
│   │   ├── adaptation_engine.py
│   │   └── explainability_engine.py
│   │
│   ├── services/
│   │   ├── ai_service.py
│   │   ├── vector_service.py
│   │   └── scheduling_service.py
│   │
│   ├── database/
│   ├── models/
│   ├── schemas/
│   └── main.py
│
├── data/
│   ├── roles.json
│   ├── skills.json
│   └── resources.json
│
├── scripts/
├── docs/
├── .env.example
└── README.md
```

---

# Data Model

The prototype currently uses a relatively small and understandable data model.

```text
User
 │
 └── Learner Profile
       │
       ├── Current Skills
       ├── Preferences
       └── Weekly Availability
                │
                ▼
             Target Role
                │
                ▼
          Required Skills
                │
                ▼
           Skill Gaps
                │
                ▼
          Learning Path
                │
                ├── Milestones
                ├── Resources
                └── Progress
```

---

# Initial Dataset

The prototype uses curated learning resources rather than attempting to scrape the entire internet.

A practical starting dataset may include approximately:

* 15–25 courses/tutorials
* 10–15 projects
* 10–15 documentation/resources
* 5–10 assessments
* several predefined target roles

The dataset is intentionally manageable so that recommendations can be tested and explained reliably.

It can be expanded later.

---

# Example Resource

```json
{
  "id": "resource_001",
  "title": "PyTorch Fundamentals",
  "type": "course",
  "skills": [
    "PyTorch",
    "Deep Learning"
  ],
  "difficulty": "Beginner",
  "estimated_hours": 10,
  "format": "video",
  "prerequisites": [
    "Python",
    "NumPy"
  ],
  "cost": "free"
}
```

---

# Local Setup

## Requirements

* Node.js 18+
* Python 3.10+
* Git
* npm
* pip

Make sure Node.js, Python, Git, npm, and pip are available in your system PATH before starting the setup.

---

## Clone

```bash
git clone https://github.com/arulperiyannagounder-collab/Pathfinder.git
cd pathfinder
```

---

## Backend

```bash
cd backend

python -m venv .venv
```

### Windows

```bash
.venv\Scripts\activate
```

### Linux / macOS

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create environment file:

```bash
cp .env.example .env
```

Add your required configuration.

Run the API:

```bash
uvicorn main:app --reload
```

Backend:

```text
http://localhost:8000
```

Swagger documentation:

```text
http://localhost:8000/docs
```

---

## Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create:

```text
.env.local
```

Example:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Run:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

---

# Environment Variables

Example:

```env
# Backend
DATABASE_URL=sqlite:///./pathfinder.db

# AI
GEMINI_API_KEY=your_api_key

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Never commit API keys to GitHub.

---

# Main API Endpoints

The prototype can expose endpoints such as:

```text
POST /api/profile/intake
POST /api/profile/analyze

POST /api/skills/gap-analysis

POST /api/recommendations

POST /api/roadmap/generate
GET  /api/roadmap/{user_id}

POST /api/roadmap/struggle
POST /api/roadmap/feedback

POST /api/progress/update

POST /api/assistant/chat
```

The exact endpoint structure may evolve with the implementation.

---

# Example Use Case

### Input

```text
I know basic Python and some machine learning.
I want to become a Computer Vision Engineer.
I can study 8 hours a week.
My target is six months.
```

### PathFinder identifies

```text
Current strengths:
Python

Current gaps:
NumPy
Deep Learning
PyTorch
Computer Vision
```

### Personalized path

```text
NumPy
   ↓
ML Foundations
   ↓
Deep Learning
   ↓
PyTorch
   ↓
Computer Vision
   ↓
Mini Project
   ↓
Capstone
```

### Later

The learner performs poorly in a PyTorch quiz.

PathFinder detects the problem and suggests:

```text
NumPy refresher
        ↓
Tensor basics
        ↓
Simple PyTorch exercises
        ↓
Retry PyTorch milestone
```

This is the core adaptive behavior of the system.

---

# What Makes PathFinder Different?

PathFinder is not trying to compete with large learning platforms on content volume.

Its focus is **personalization and sequencing**.

| Traditional Approach           | PathFinder                    |
| ------------------------------ | ----------------------------- |
| Search for courses             | Start with learner goal       |
| Large list of resources        | Small relevant set            |
| Course order chosen by learner | Prerequisite-aware ordering   |
| Generic recommendations        | Profile-based recommendations |
| Static roadmap                 | Adaptive roadmap              |
| Completion as progress         | Progress + assessment         |
| No explanation                 | Recommendation reasoning      |
| Fixed timeline                 | Time-aware estimate           |

---

# Design Philosophy

## Keep the learner journey simple

The learner should not have to understand:

* embeddings,
* vector databases,
* DAGs,
* scoring formulas,
* LLM pipelines.

Those are implementation details.

The learner should simply see:

```text
Where am I?
       ↓
Where do I want to go?
       ↓
What am I missing?
       ↓
What should I learn next?
       ↓
Am I progressing?
       ↓
What should change now?
```

---

# Realistic Scope

PathFinder is designed as a **working prototype**.

The current implementation focuses on:

* personalized learner profiling,
* curated target-role skill profiles,
* practical skill-gap analysis,
* resource recommendation,
* prerequisite-aware roadmap generation,
* explainable recommendations,
* progress tracking,
* basic adaptive re-routing.

It does **not** claim to:

* accurately certify professional competency,
* perfectly predict employment outcomes,
* represent the complete global job market,
* automatically evaluate every type of project,
* replace teachers, mentors, or professional assessment.

These are potential future directions.

---

# Future Improvements

Possible extensions include:

### Job Market Integration

Connect target skills with current job descriptions and regional demand.

### GitHub Portfolio Analysis

Analyze repositories and project evidence against target skills.

### Better Skill Verification

Use coding assessments and project evaluation to improve confidence scores.

### More Learning Providers

Expand beyond the curated initial resource dataset.

### Multi-Goal Planning

Allow learners to compare several target roles and choose the most realistic path.

### Skill Decay

Use inactivity and reassessment to identify skills that may need revision.

---

# Demo Flow

The recommended product demonstration:

```text
1. Learner enters their background and goal
             ↓
2. AI extracts the learner profile
             ↓
3. Skill-gap analysis is generated
             ↓
4. Personalized learning path is created
             ↓
5. Learner explores the roadmap
             ↓
6. "Why this resource?" explanation
             ↓
7. Learner changes weekly study time
             ↓
8. Timeline is recalculated
             ↓
9. Learner selects "I'm struggling"
             ↓
10. System inserts a remediation path
             ↓
11. Progress is updated
```

---

# Project Vision

PathFinder is built around a simple idea:

> **The problem with online learning is not a lack of content. It is the lack of a personalized route through that content.**

PathFinder aims to make that route clearer.

Instead of asking:

> **"Which course should I take?"**

the learner gets a more useful answer:

> **"Based on where you are now and where you want to go, this is what you should learn next, this is why it matters, and this is how the path can change as you progress."**

---

# Status

**Project:** In Development

**Stage:** Prototype

**Primary Goal:** Build and demonstrate an end-to-end personalized learning path recommendation workflow.

---

# License

This project is developed for educational, research, and prototype purposes.

A formal open-source license can be added before public release.

---

# Authors

**PathFinder Team**

Building a more structured way to navigate self-learning.

---

## PathFinder

### **Know where you are.**

### **Know where you want to go.**

### **Find the path between them.**
