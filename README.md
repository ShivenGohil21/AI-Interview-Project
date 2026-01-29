# PrepWise - AI-Powered Interview Preparation Platform

An intelligent interview preparation platform that combines AI-generated questions, voice-assisted mock interviews, and comprehensive feedback to help users excel in their job interviews.

## 🏗️ Project Structure

```
my-app/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Authentication routes
│   │   ├── sign-in/page.tsx      # Sign-in page
│   │   └── sign-up/page.tsx      # Sign-up page
│   ├── (root)/                   # Protected routes
│   │   ├── page.tsx              # Dashboard/Home
│   │   ├── interview/            # Interview management
│   │   │   ├── page.tsx          # Interview list/setup
│   │   │   └── [id]/             # Dynamic interview routes
│   │   │       ├── page.tsx      # Interview session
│   │   │       └── feedback/     # Post-interview feedback
│   │   └── layout.tsx            # Protected layout
│   ├── api/                      # API routes
│   │   └── vapi/
│   │       └── generate/         # AI question generation
│   │           └── route.ts
│   ├── components/               # React components
│   ├── globals.css               # Global styles
│   └── layout.tsx                # Root layout
├── components/                   # Shared components
│   ├── ui/                       # Shadcn/ui components
│   ├── Agent.tsx                 # Voice assistant component
│   ├── AuthForm.tsx              # Authentication forms
│   ├── InterviewCard.tsx         # Interview display card
│   └── ...
├── constants/                    # App constants
├── firebase/                     # Firebase configuration
│   ├── admin.ts                  # Server-side Firebase
│   └── client.ts                 # Client-side Firebase
├── lib/                          # Utility libraries
│   ├── actions/                  # Server actions
│   │   ├── auth.action.ts        # Authentication actions
│   │   └── general.action.ts     # General app actions
│   ├── utils.ts                  # Utility functions
│   └── vapi.sdk.ts               # VAPI integration
├── public/                       # Static assets
├── types/                        # TypeScript definitions
└── ...
```

## 🔄 Application Workflow

### 1. Authentication Flow
```
User Access → Firebase Auth → Session Cookie → Protected Routes
```

- **Client-side**: Firebase Authentication handles sign-in/sign-up
- **Server-side**: Firebase Admin SDK validates sessions via cookies
- **Session Management**: Secure HTTP-only cookies with 7-day expiration

### 2. Interview Creation Flow
```
User Input → API Route → AI Generation → Firestore Storage → UI Display
```

1. User fills interview parameters (role, level, tech stack, etc.)
2. Frontend calls `/api/vapi/generate` with form data
3. API uses Google Gemini AI to generate interview questions
4. Questions stored in Firestore with user association
5. Interview cards displayed on dashboard

### 3. Interview Session Flow
```
Interview Start → VAPI Voice Assistant → Real-time Interaction → Feedback Generation
```

1. User starts interview session
2. VAPI SDK initializes voice assistant
3. AI-powered voice interaction with generated questions
4. Session data collected for feedback analysis
5. Post-interview feedback provided

## � System Architecture & Data Flow

### High-Level Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                           PrepWise Platform                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                     │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐             │
│  │   Frontend  │    │   Backend   │    │  External   │             │
│  │  (Next.js)  │    │   (Next.js) │    │  Services   │             │
│  └──────┬──────┘    └──────┬──────┘    └──────┬──────┘             │
│         │                  │                  │                     │
│         └─────────┬────────┴─────────┬────────┘                     │
│                   │                  │                              │
│          ┌────────▼────────┐         │                              │
│          │   Firebase      │         │                              │
│          │   Ecosystem     │         │                              │
│          └────────┬────────┘         │                              │
│                   │                  │                              │
│         ┌─────────┴─────────┐        │                              │
│         │                   │        │                              │
│         ▼                   ▼        ▼                              │
│  ┌─────────────┐    ┌─────────────┐ ┌─────────────┐                │
│  │  Firebase   │    │  Firestore  │ │    VAPI     │                │
│  │    Auth     │    │  Database   │ │ Voice Asst. │                │
│  └─────────────┘    └─────────────┘ └─────────────┘                │
│                                                                     │
└─────────────────────────────────────────────────────────────────────┘
```

### Detailed Component Connection Flowchart

```mermaid
graph TB
    %% User Entry Points
    User[👤 User] --> AuthPages[Authentication Pages<br/>/sign-in, /sign-up]
    User --> Dashboard[Dashboard<br/>/(root)/page.tsx]

    %% Authentication Flow
    AuthPages --> FirebaseClient[Firebase Client SDK<br/>firebase/client.ts]
    FirebaseClient --> FirebaseAuth[Firebase Auth Service]
    FirebaseAuth --> SessionCookie[Session Cookie<br/>HTTP-only, 7 days]

    %% Protected Routes
    SessionCookie --> ProtectedLayout[Protected Layout<br/>app/(root)/layout.tsx]
    ProtectedLayout --> Dashboard
    ProtectedLayout --> InterviewPages[Interview Pages<br/>/interview/*]

    %% Interview Creation Flow
    InterviewSetup[Interview Setup Form<br/>/interview/page.tsx] --> GenerateAPI[API Route<br/>/api/vapi/generate]
    GenerateAPI --> GoogleAI[Google Gemini AI<br/>gemini-2.0-flash-001]
    GoogleAI --> Questions[Generated Questions<br/>JSON Array]
    Questions --> Firestore[(Firestore Database<br/>interviews collection)]
    Firestore --> InterviewCard[Interview Cards<br/>InterviewCard.tsx]

    %% Voice Interview Flow
    InterviewSession[Interview Session<br/>/interview/[id]/page.tsx] --> VAPISDK[VAPI SDK<br/>lib/vapi.sdk.ts]
    VAPISDK --> VAPIService[VAPI.ai Service<br/>Real-time Voice]
    VAPIService --> VoiceInteraction[Voice Interaction<br/>Agent.tsx Component]
    VoiceInteraction --> Feedback[Feedback Generation<br/>/interview/[id]/feedback]

    %% Database Connections
    FirebaseAdmin[Firebase Admin SDK<br/>firebase/admin.ts] --> Firestore
    FirebaseAdmin --> FirebaseAuthAdmin[Firebase Auth Admin<br/>User Management]

    %% Server Actions
    AuthActions[Auth Actions<br/>lib/actions/auth.action.ts] --> FirebaseAdmin
    GeneralActions[General Actions<br/>lib/actions/general.action.ts] --> Firestore

    %% Data Flow Arrows
    User -.->|Input| InterviewSetup
    InterviewSetup -.->|POST Request| GenerateAPI
    GenerateAPI -.->|AI Prompt| GoogleAI
    GoogleAI -.->|Response| GenerateAPI
    GenerateAPI -.->|Store| Firestore
    Firestore -.->|Fetch| InterviewCard
    InterviewCard -.->|Display| Dashboard

    %% Styling
    classDef frontend fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef backend fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef external fill:#e8f5e8,stroke:#1b5e20,stroke-width:2px
    classDef database fill:#fff3e0,stroke:#e65100,stroke-width:2px

    class AuthPages,InterviewSetup,InterviewSession,Dashboard,InterviewPages,ProtectedLayout,InterviewCard,VoiceInteraction,Feedback frontend
    class GenerateAPI,AuthActions,GeneralActions,VAPISDK backend
    class FirebaseClient,FirebaseAdmin,SessionCookie backend
    class FirebaseAuth,FirebaseAuthAdmin,Firestore,VAPIService,GoogleAI external
    class Firestore database
```

### Data Flow Explanation

#### 1. **User Authentication Flow**
```
Browser → Next.js Pages → Firebase Client SDK → Firebase Auth → Session Cookie → Server Validation → Protected Routes
```

#### 2. **Interview Generation Flow**
```
Form Input → Next.js API Route → Google AI SDK → Gemini AI → JSON Response → Firestore → UI Components
```

#### 3. **Voice Interview Flow**
```
Interview Start → VAPI SDK → VAPI Service → Real-time Audio → Feedback → Database → Results Display
```

#### 4. **Database Operations**
```
Server Actions → Firebase Admin SDK → Firestore Operations → Data Retrieval → Component Props → UI Rendering
```

### Component Integration Map

```
Next.js App Router
├── Client Components (useState, useEffect)
│   ├── Firebase Client SDK (Authentication)
│   ├── VAPI SDK (Voice Assistant)
│   └── UI Components (Shadcn/ui)
├── Server Components (async/await)
│   ├── Server Actions (Data Mutations)
│   ├── Firebase Admin SDK (Secure Operations)
│   └── API Routes (External Integrations)
└── Shared Utilities
    ├── TypeScript Types
    ├── Validation (Zod)
    └── Helper Functions
```
## 🌐 Client-Server Request/Response Flowcharts

### HTTP Request Flow: Interview Generation

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Browser as 🌐 Browser
    participant ClientComp as ⚛️ Client Component<br/>(Interview Setup)
    participant NextJS as 🚀 Next.js Runtime
    participant APIRoute as 📡 API Route<br/>(/api/vapi/generate)
    participant GoogleAI as 🤖 Google Gemini AI
    participant Firestore as 🔥 Firestore DB
    participant Response as 📦 Response

    User->>Browser: Fill Interview Form
    Browser->>ClientComp: Form Submission
    ClientComp->>NextJS: fetch('/api/vapi/generate', {<br/>method: 'POST',<br/>body: JSON.stringify(data)<br/>})

    NextJS->>APIRoute: HTTP POST Request
    APIRoute->>GoogleAI: generateText() with prompt
    GoogleAI-->>APIRoute: AI Generated Questions (JSON)
    APIRoute->>Firestore: db.collection('interviews').add(data)
    Firestore-->>APIRoute: Document Created
    APIRoute-->>NextJS: Response.json({success: true})

    NextJS-->>ClientComp: HTTP Response (200 OK)
    ClientComp-->>Browser: Update UI / Redirect
    Browser-->>User: Success Message / Interview Created
```

### Server Actions Flow: Authentication

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Browser as 🌐 Browser
    participant ClientComp as ⚛️ Client Component<br/>(Auth Form)
    participant NextJS as 🚀 Next.js Server
    participant ServerAction as ⚙️ Server Action<br/>(signUp/signIn)
    participant FirebaseAdmin as 🔥 Firebase Admin SDK
    participant FirebaseAuth as 🔐 Firebase Auth
    participant Firestore as 🗄️ Firestore DB
    participant Cookies as 🍪 Cookie Store

    User->>Browser: Submit Auth Form
    Browser->>ClientComp: Form Data
    ClientComp->>NextJS: Server Action Call<br/>action(formData)

    NextJS->>ServerAction: Execute Server Function
    ServerAction->>FirebaseAdmin: auth.createSessionCookie(idToken)
    FirebaseAdmin->>FirebaseAuth: Validate Token & Create Session
    FirebaseAuth-->>FirebaseAdmin: Session Cookie String
    ServerAction->>Cookies: set('session', cookieValue, options)
    ServerAction->>Firestore: Check/Create User Document
    Firestore-->>ServerAction: User Data Confirmed

    ServerAction-->>NextJS: {success: true, redirect: '/'}
    NextJS-->>ClientComp: Server Action Response
    ClientComp-->>Browser: Redirect to Dashboard
    Browser-->>User: Authenticated & Redirected
```

### Real-time Voice Session Flow

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Browser as 🌐 Browser
    participant VoiceComp as 🎙️ Voice Component<br/>(Agent.tsx)
    participant VAPISDK as 🎯 VAPI SDK
    participant VAPIServer as 🌐 VAPI.ai Servers
    participant WebSocket as 🔄 WebSocket
    participant AudioStream as 🎵 Audio Stream
    participant Feedback as 📊 Feedback System

    User->>Browser: Start Interview
    Browser->>VoiceComp: Initialize Voice Session
    VoiceComp->>VAPISDK: vapi.start()
    VAPISDK->>VAPIServer: WebSocket Connection<br/>wss://api.vapi.ai/ws
    VAPIServer-->>VAPISDK: Connection Established

    VAPISDK->>WebSocket: Send Interview Context<br/>(Questions, Settings)
    WebSocket-->>AudioStream: Audio Data Stream
    AudioStream-->>User: Voice Output (AI Questions)

    User->>AudioStream: Voice Input (Answers)
    AudioStream->>WebSocket: Audio Data
    WebSocket->>VAPIServer: Process Response
    VAPIServer-->>WebSocket: AI Analysis & Feedback
    WebSocket-->>VAPISDK: Real-time Events

    VAPISDK-->>VoiceComp: Event Updates<br/>(speech, function_calls, etc.)
    VoiceComp-->>Browser: UI Updates
    Browser-->>User: Live Feedback

    Note over VAPIServer,Feedback: Session Complete
    VAPIServer->>Feedback: Generate Final Feedback
    Feedback-->>VoiceComp: Post-Interview Analysis
```

## 🚀 Complete User Workflow: Login to Voice Interview

### End-to-End User Journey Flowchart

```mermaid
stateDiagram-v2
    [*] --> LoginPage: User visits app
    LoginPage --> FirebaseAuth: Click Sign In/Sign Up
    FirebaseAuth --> SessionCreated: Authentication Success
    SessionCreated --> Dashboard: Redirect to /(root)

    Dashboard --> InterviewList: Load User Interviews
    InterviewList --> CreateInterview: Click "Create Interview"
    CreateInterview --> InterviewForm: Fill Interview Details

    InterviewForm --> APIGenerate: Submit Form
    APIGenerate --> GoogleAI: Generate Questions
    GoogleAI --> StoreInterview: AI Questions Generated
    StoreInterview --> InterviewCard: Interview Created in DB

    InterviewCard --> StartInterview: Click "Start Interview"
    StartInterview --> VoiceSession: Initialize VAPI
    VoiceSession --> WebSocketConnect: Establish Connection

    WebSocketConnect --> AudioStream: Start Voice Streaming
    AudioStream --> QuestionPlayback: AI Asks Question
    QuestionPlayback --> UserResponse: User Speaks Answer

    UserResponse --> AudioProcessing: Process Audio
    AudioProcessing --> AIAnalysis: Analyze Response
    AIAnalysis --> NextQuestion: Provide Feedback & Continue

    NextQuestion --> QuestionPlayback: Next Question
    NextQuestion --> InterviewComplete: All Questions Done

    InterviewComplete --> GenerateFeedback: Create Feedback Report
    GenerateFeedback --> FeedbackPage: Show Results
    FeedbackPage --> Dashboard: Return to Dashboard

    Dashboard --> [*]: User satisfied or create new interview

    note right of LoginPage : Authentication Required
    note right of InterviewForm : AI Question Generation
    note right of VoiceSession : Real-time Voice Interaction
    note right of AudioProcessing : Speech-to-Text & Analysis
```

### Detailed Step-by-Step User Workflow

```mermaid
flowchart TD
    %% Start
    A[👤 User Opens App] --> B{First Time User?}

    %% Authentication Branch
    B -->|Yes| C[📝 Sign Up Page<br/>/(auth)/sign-up]
    B -->|No| D[🔐 Sign In Page<br/>/(auth)/sign-in]

    C --> E[Fill Registration Form<br/>Name, Email, Password]
    D --> F[Fill Login Form<br/>Email, Password]

    E --> G[Firebase Client Auth<br/>createUserWithEmailAndPassword]
    F --> H[Firebase Client Auth<br/>signInWithEmailAndPassword]

    G --> I[Get ID Token<br/>user.getIdToken()]
    H --> I

    I --> J[Server Action Call<br/>setSessionCookie(idToken)]
    J --> K[Firebase Admin SDK<br/>auth.createSessionCookie]
    K --> L[Set HTTP-only Cookie<br/>7-day expiration]
    L --> M[Create/Update User in Firestore<br/>users collection]

    M --> N[✅ Authentication Success]
    N --> O[🚀 Redirect to Dashboard<br/>/(root)/page.tsx]

    %% Dashboard
    O --> P[Server Component Loads<br/>Check Session Cookie]
    P --> Q[Validate Session<br/>Firebase Admin SDK]
    Q --> R[Fetch User Data<br/>getCurrentUser()]
    R --> S[Fetch User Interviews<br/>getInterviewsByUserId()]

    S --> T[🎨 Render Dashboard<br/>Interview Cards + Stats]

    %% Interview Creation
    T --> U[👆 Click "Create Interview"]
    U --> V[📋 Interview Setup Form<br/>/interview/page.tsx]
    V --> W[Fill Interview Parameters<br/>Role, Level, Tech Stack, etc.]

    W --> X[🚀 Submit Form<br/>fetch('/api/vapi/generate')]
    X --> Y[📡 API Route Handler<br/>POST /api/vapi/generate]

    Y --> Z[🤖 Call Google Gemini AI<br/>generateText() with prompt]
    Z --> AA[📝 Generate Interview Questions<br/>JSON array format]

    AA --> BB[💾 Store in Firestore<br/>interviews collection]
    BB --> CC[✅ Return Success Response<br/>{success: true}]

    CC --> DD[🔄 Update UI<br/>Show New Interview Card]
    DD --> T

    %% Voice Interview Session
    T --> EE[👆 Click "Start Interview"]
    EE --> FF[🎙️ Interview Session Page<br/>/interview/[id]/page.tsx]

    FF --> GG[Load Interview Data<br/>From Firestore]
    GG --> HH[🎯 Initialize VAPI SDK<br/>new Vapi(token)]

    HH --> II[🌐 Connect to VAPI.ai<br/>WebSocket Connection]
    II --> JJ[🎵 Start Audio Streaming<br/>Microphone Access]

    JJ --> KK[🎤 AI Voice Assistant<br/>"Welcome to your interview"]
    KK --> LL[📢 Play First Question<br/>Text-to-Speech]

    LL --> MM[👂 Listen for User Response<br/>Speech Recognition]
    MM --> NN{User Speaks?}

    NN -->|Yes| OO[🎵 Capture Audio Input<br/>Real-time streaming]
    OO --> PP[🔄 Send to VAPI.ai<br/>WebSocket message]

    PP --> QQ[🤖 AI Processing<br/>Speech-to-Text + Analysis]
    QQ --> RR[📊 Generate Feedback<br/>Response quality, suggestions]

    RR --> SS[🎤 AI Response<br/>"Good answer" or follow-up]
    SS --> TT{More Questions?}

    TT -->|Yes| LL
    TT -->|No| UU[🏁 Interview Complete]

    NN -->|No| VV[⏰ Timeout / No Response]
    VV --> WW[🤖 AI Prompt<br/>"Are you ready to continue?"]

    %% Feedback & Results
    UU --> XX[📊 Generate Final Feedback<br/>Overall performance]
    XX --> YY[📈 Calculate Scores<br/>Technical, Communication, etc.]

    YY --> ZZ[💾 Store Feedback Data<br/>Firestore update]
    ZZ --> AAA[📄 Feedback Page<br/>/interview/[id]/feedback]

    AAA --> BBB[📊 Display Results<br/>Charts, suggestions, tips]
    BBB --> CCC[🔙 Return to Dashboard<br/>User can create new interview]

    %% Error Handling
    G -->|Error| DDD[❌ Show Error Message<br/>"User already exists"]
    H -->|Error| EEE[❌ Show Error Message<br/>"Invalid credentials"]
    Z -->|Error| FFF[❌ API Error Handling<br/>Retry or fallback]
    II -->|Error| GGG[❌ Connection Failed<br/>Retry or offline mode]

    %% Styling
    classDef auth fill:#e3f2fd,stroke:#1976d2,stroke-width:2px
    classDef server fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    classDef client fill:#e8f5e8,stroke:#388e3c,stroke-width:2px
    classDef ai fill:#fff3e0,stroke:#f57c00,stroke-width:2px
    classDef voice fill:#fce4ec,stroke:#c2185b,stroke-width:2px
    classDef error fill:#ffebee,stroke:#d32f2f,stroke-width:2px

    class C,D,E,F,G,H,I,J,K,L,M,N auth
    class X,Y,Z,AA,BB,CC,FF,GG,HH,II,JJ,KK,LL,MM,OO,PP,QQ,RR,SS,XX,YY,ZZ server
    class A,B,O,P,Q,R,S,T,U,V,W,DD,EE,AAA,BBB,CCC client
    class Z,AA,QQ,RR,XX ai
    class JJ,LL,MM,NN,OO,PP,SS,TT,UU,VV,WW voice
    class DDD,EEE,FFF,GGG error
```

### Voice Generation & Audio Processing Details

```mermaid
graph LR
    A[🎤 User Speaks] --> B[Microphone Input]
    B --> C[Audio Stream<br/>WebRTC/MediaRecorder]
    C --> D[VAPI.ai WebSocket]
    D --> E[Speech Recognition<br/>Google/STT Engine]
    E --> F[Text Transcription]
    F --> G[AI Analysis Engine<br/>Response Quality Check]
    G --> H[Feedback Generation]
    H --> I[Text-to-Speech Engine<br/>Google TTS/ElevenLabs]
    I --> J[Audio Synthesis]
    J --> K[🎧 Speaker Output]

    L[Interview Questions<br/>From Database] --> M[Question Queue]
    M --> N[Text-to-Speech<br/>Convert to Audio]
    N --> O[Audio Buffer]
    O --> P[WebSocket Stream]
    P --> K

    Q[User Response Analysis] --> R[Sentiment Analysis]
    R --> S[Technical Accuracy]
    S --> T[Communication Skills]
    T --> U[Overall Score<br/>0-100]

    V[Real-time Metrics] --> W[Response Time]
    W --> X[Clarity Score]
    X --> Y[Confidence Level]
    Y --> U

    classDef input fill:#e3f2fd,stroke:#1976d2
    classDef process fill:#fff3e0,stroke:#f57c00
    classDef output fill:#e8f5e8,stroke:#388e3c
    classDef analysis fill:#f3e5f5,stroke:#7b1fa2

    class A,B,C input
    class D,E,F,G,H,I,J,N,O,P process
    class K output
    class Q,R,S,T,U,V,W,X,Y analysis
```

### Key Workflow Stages Summary

| Stage | User Action | Server Response | Data Flow |
|-------|-------------|-----------------|-----------|
| **1. Authentication** | Sign in/up form | Session cookie creation | Client → Firebase → Server → Cookie |
| **2. Dashboard Load** | Page navigation | Server-side rendering | Cookie validation → DB queries → HTML |
| **3. Interview Setup** | Form submission | AI question generation | Form data → API → AI → Database |
| **4. Voice Session** | Start interview | WebSocket connection | Questions → VAPI → Audio stream → User |
| **5. Response Processing** | Speak answers | Real-time analysis | Audio → STT → AI analysis → TTS feedback |
| **6. Feedback** | View results | Performance report | Analysis data → Charts → Recommendations |

### Critical Path Timeline

```
0s: User loads app → Authentication check
2s: Dashboard renders → Interview cards load
5s: User clicks "Create Interview" → Form loads
10s: Form submission → AI generation begins
15s: Questions generated → Interview stored → UI updates
20s: User starts interview → VAPI connection
22s: Audio streaming begins → First question plays
25s+: Real-time conversation → Continuous feedback loop
Final: Interview complete → Feedback generation → Results display
```

### Data Fetching Flow: Dashboard Loading

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Browser as 🌐 Browser
    participant PageComp as 📄 Page Component<br/>/(root)/page.tsx
    participant NextJS as 🚀 Next.js Server
    participant ServerAction as ⚙️ Server Action<br/>(getCurrentUser)
    participant FirebaseAdmin as 🔥 Firebase Admin SDK
    participant Cookies as 🍪 Cookie Store
    participant Firestore as 🗄️ Firestore DB
    participant Render as 🎨 React Render

    User->>Browser: Navigate to Dashboard
    Browser->>NextJS: HTTP GET / (root)
    NextJS->>PageComp: Server Component Execution

    PageComp->>ServerAction: await getCurrentUser()
    ServerAction->>Cookies: cookies().get('session')
    Cookies-->>ServerAction: Session Cookie Value
    ServerAction->>FirebaseAdmin: auth.verifySessionCookie(cookie)
    FirebaseAdmin-->>ServerAction: Decoded User Claims

    ServerAction->>Firestore: db.collection('users').doc(uid).get()
    Firestore-->>ServerAction: User Document
    ServerAction-->>PageComp: User Object

    PageComp->>ServerAction: await getInterviewsByUserId(user.id)
    ServerAction->>Firestore: Query interviews collection
    Firestore-->>ServerAction: Interview Documents Array
    ServerAction-->>PageComp: Interviews Data

    PageComp->>Render: React Server Rendering
    Render-->>NextJS: HTML + Hydration Data
    NextJS-->>Browser: Server-Side Rendered Page
    Browser-->>User: Interactive Dashboard
```

### Request/Response Types Summary

| Operation Type | Client → Server | Server → Client | Use Case |
|----------------|-----------------|-----------------|----------|
| **API Routes** | `fetch('/api/*')` | `Response.json()` | External APIs, AI generation |
| **Server Actions** | `action(formData)` | Return value/object | Form submissions, mutations |
| **Page Loads** | HTTP GET | Server-rendered HTML | Initial page loads, SSR |
| **Real-time** | WebSocket events | WebSocket messages | Voice interactions, live updates |
| **Static Assets** | HTTP GET | File content | Images, CSS, JS bundles |

### Key Request/Response Patterns

#### 1. **Form Submissions** (Server Actions)
```typescript
// Client
const result = await action(formData)

// Server
export async function action(formData: FormData) {
  // Process data
  return { success: true, data: result }
}
```

#### 2. **API Calls** (API Routes)
```typescript
// Client
const response = await fetch('/api/endpoint', {
  method: 'POST',
  body: JSON.stringify(data)
})
const result = await response.json()

// Server
export async function POST(request: Request) {
  const data = await request.json()
  // Process
  return Response.json(result)
}
```

#### 3. **Data Fetching** (Server Components)
```typescript
// Server Component
async function Page() {
  const data = await serverAction() // Runs on server
  return <Component data={data} />
}
```

#### 4. **Real-time Communication** (WebSockets)
```typescript
// Client
vapi.on('event', (data) => {
  // Handle real-time updates
})

// Server (VAPI handles this)
WebSocket connection maintains bidirectional communication
```
### Service Dependencies

- **Firebase Client**: Used in browser for auth operations
- **Firebase Admin**: Used on server for secure database operations
- **VAPI SDK**: Client-side voice processing and real-time communication
- **Google AI**: Server-side question generation via API routes
- **Firestore**: NoSQL database for user data and interview records

## �🛠️ Technology Stack & Integrations

### Frontend (Next.js 16)
- **Framework**: Next.js with App Router
- **Styling**: Tailwind CSS with custom components
- **UI Components**: Radix UI primitives via Shadcn/ui
- **Forms**: React Hook Form with Zod validation
- **State Management**: Server Components + Client Components

### Backend & APIs
- **Authentication**: Firebase Auth (client + admin SDK)
- **Database**: Firestore (NoSQL document database)
- **AI Generation**: Google Gemini 2.0 Flash via Vercel AI SDK
- **Voice Assistant**: VAPI.ai for real-time voice interactions
- **Server Actions**: Next.js server functions for data mutations

### Development Tools
- **Language**: TypeScript
- **Linting**: ESLint
- **Package Manager**: npm
- **Build Tool**: Next.js built-in

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase project
- VAPI.ai account
- Google AI API key

### Environment Setup

Create `.env.local` in the root directory:

```env
# Firebase Configuration
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-service-account-email
FIREBASE_PRIVATE_KEY=your-private-key

# VAPI Configuration
NEXT_PUBLIC_VAPI_WEB_TOKEN=your-vapi-token

# Google AI
GOOGLE_GENERATIVE_AI_API_KEY=your-google-ai-key
```

### Installation & Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)**

### Build & Production

```bash
# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 🔐 Authentication System

### Client-side Auth (`firebase/client.ts`)
- Initializes Firebase app
- Exports `auth` (Authentication) and `db` (Firestore) instances
- Used in client components for sign-in/sign-up flows

### Server-side Auth (`firebase/admin.ts`)
- Initializes Firebase Admin SDK
- Uses service account credentials from environment
- Exports admin `auth` and `db` for server operations

### Session Management (`lib/actions/auth.action.ts`)
- Creates session cookies from ID tokens
- Validates user sessions on protected routes
- Handles user registration in Firestore

## 📊 Data Flow & API Integration

### Question Generation API (`/api/vapi/generate`)
```
POST /api/vapi/generate
Body: { type, role, level, techstack, amount, userid }

Process:
1. Receive interview parameters
2. Generate questions using Google Gemini AI
3. Store interview data in Firestore
4. Return success response
```

### Database Schema (Firestore)
```
users/{uid}
├── name: string
├── email: string
└── ... (profile data)

interviews/{id}
├── role: string
├── type: string
├── level: string
├── techstack: string[]
├── questions: string[]
├── userId: string
├── finalized: boolean
├── coverImage: string
└── createdAt: timestamp
```

## 🎙️ Voice Assistant Integration

### VAPI Setup (`lib/vapi.sdk.ts`)
```typescript
import Vapi from '@vapi-ai/web';
export const vapi = new Vapi(process.env.NEXT_PUBLIC_VAPI_WEB_TOKEN!);
```

### Voice Session Flow
1. Initialize VAPI client with token
2. Load interview questions from database
3. Start voice session with AI assistant
4. Handle real-time audio streaming
5. Process responses and provide feedback

## 🎨 UI Components & Styling

### Component Architecture
- **Atomic Design**: Small, reusable UI components
- **Shadcn/ui**: Pre-built accessible components
- **Tailwind CSS**: Utility-first styling
- **Custom Components**: Business logic components

### Key Components
- `AuthForm`: Handles sign-in/sign-up forms
- `InterviewCard`: Displays interview information
- `Agent`: Voice assistant interface
- `FormField`: Reusable form inputs

## 🔄 Development Workflow

### Adding New Features
1. **Plan**: Define requirements and data flow
2. **API**: Create/update API routes if needed
3. **Database**: Update Firestore schema
4. **Components**: Build UI components
5. **Integration**: Connect frontend to backend
6. **Testing**: Validate functionality

### Code Organization
- **Server Actions**: Data mutations in `lib/actions/`
- **API Routes**: External integrations in `app/api/`
- **Components**: UI logic in `components/`
- **Utils**: Helper functions in `lib/utils.ts`

## 🚀 Deployment

### Vercel Deployment
1. Connect GitHub repository
2. Configure environment variables
3. Deploy automatically on push to main

### Environment Variables Required
- All Firebase credentials
- VAPI web token
- Google AI API key

## 📝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes with proper TypeScript types
4. Test thoroughly
5. Submit pull request

## 📄 License

This project is private and proprietary.
