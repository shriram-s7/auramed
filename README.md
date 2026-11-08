# AuraMed — Clinical Decision Support for Women’s Health

**Team OncoCatch** connects screening evidence, doctor review, reports and patient follow-up across breast screening, cervical cytology and PCOS assessment.

[Live public demo](https://auramed-theta.vercel.app) · [Recorded demonstration](https://youtu.be/Dbne7Zs1pR8) · [Models & releases](https://github.com/shriram-s7/auramed/releases/tag/v1.0.0) · [Editable presentation](docs/OncoCatch_AuraMed_Presentation.pptx) · [GitHub](https://github.com/shriram-s7/auramed) · AWS deployment reference: [auramed-aws](https://github.com/shriram-s7/auramed-aws)

> Research and demonstration prototype. Clinical accuracy and regulatory approval have not been established. Model attention maps support interpretation; they do not establish a diagnosis. PCOS is an endocrine condition, not cancer.

## The workflow

```mermaid
flowchart LR
 A[Patient and screening module] --> B[Scan and clinical inputs]
 B --> C[Image quality and model assessment]
 C --> D[Image + clinical evidence]
 D --> E[Doctor review and report]
 E --> F[Patient portal and follow-up]
```

Doctors can manage examinations, inspect image findings and clinical contributions, review reports, export PDFs and coordinate follow-up. Patients have reports, history and appointments. Administrators have user, report and audit views.

![Public sample scan and saved heatmap](docs/results-preview.png)

## What the full app includes

| Area | What it does |
|---|---|
| Roles | Admin, doctor and patient portals with role-based route guards. New doctors stay locked out until an admin verifies them. |
| Scans | Upload, image-quality check, model inference (breast, cervical, PCOS), clinical scoring, fusion, reasoning, trajectory. Models fail closed when weights are missing. |
| Review and signing | Optional clinician review (source, findings, assessment, plan) that fills the report sections; signing locks the report; later changes need an addendum; releasing to the patient portal is a separate step. If a review is started it must be completed before signing. |
| Reports | PDF export with the clinician sign-off (name, registration number, UTC time). There is no drawn or cryptographic signature. |
| Follow-up | Appointments, patient change requests, per-appointment reminders, referrals with a closed loop (referred, contacted, scheduled, seen, outcome), recalls (`/doctor/recalls`), and the Care hub (`/doctor/care`) with patient requests, triage queue, message status and contact preferences. |
| Messaging | Preview mode by default; email, SMS and WhatsApp need SMTP/Twilio credentials in `backend/.env` and patient opt-in. |
| Security | Uploads and scan images are served only through authenticated, ownership-scoped routes (`/uploads/...`). Unexpected errors return a generic message and are logged server-side. |
| Audit | Audit log, data-deletion requests and admin review. |


## Public demo versus local app

| Capability | Public Vercel demo | Full local app |
|---|---|---|
| Inference | Nine saved examples; no live model execution | Trained PyTorch models |
| Inputs | Fixed sample files and matching clinical fields | Uploaded scans and clinical fields |
| Reports | Labeled sample PDFs | Backend review and PDF workflow |
| Signing/sharing | Simulated within the current tab | Backend workflow; external delivery needs configuration |
| Data | Public sample fixtures | Persistent database and uploads |

The hosted adapter rejects unsupported inputs and writes instead of inventing predictions. Local development always uses the backend. Do not enter personal or patient data in the public demo.

### Sample login accounts

| Role | Email | Password |
|---|---|---|
| Doctor | testdr1@auramed.com | Doctor@123 |
| Patient | testpatient1@auramed.com | Patient@123 |
| Admin | testadmin1@auramed.com | Admin@123 |

These are intentionally public test accounts, also seeded by the local SQLite demo launcher on first use. They are not production credentials.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React, React Router, Recharts, Axios, Vite (Vercel for the public demo) |
| Backend | FastAPI, Uvicorn, SQLAlchemy, Alembic, Pydantic |
| Database | PostgreSQL (`docker-compose.yml`) or SQLite (local demo launcher) |
| ML | PyTorch, torchvision, timm, OpenCV, NumPy, Pillow (breast, cervical and PCOS models) |
| Auth | JWT (python-jose), bcrypt via passlib |
| Reports and jobs | ReportLab and WeasyPrint for PDFs, APScheduler for reminders |
| Messaging | SMTP email; optional Twilio SMS/WhatsApp (credentials via `backend/.env`) |

## Architecture

```mermaid
flowchart TD
 UI[React / Vite / Tailwind] --> API[FastAPI / Python / JWT]
 API --> IMG[PyTorch / torchvision / timm]
 API --> CLIN[Clinical scoring]
 IMG --> F[Weighted fusion and explanations]
 CLIN --> F
 F --> R[Doctor report review]
 API --> DB[SQLAlchemy / PostgreSQL or SQLite]
 R --> PDF[PDF export]
 R --> PORTAL[Patient portal and follow-up]
```

| Area | Technology |
|---|---|
| Frontend | React 18, JavaScript, React Router, Axios, Recharts, Lucide |
| Backend | FastAPI, Uvicorn, Pydantic, SQLAlchemy, Alembic |
| Breast model | ResNet-50 binary classifier |
| Cervical model | ViT-Base-Patch16-224 via timm |
| PCOS model | ResNet-50 with dropout and a two-class head |
| Clinical assessment | Module-specific scoring and PCOS criteria logic |
| Reporting | ReportLab / WeasyPrint |
| Optional delivery | SMTP and Twilio, requiring separate configuration |

Image and clinical processing run inside the Python backend. No external LLM service is required. Model metadata contains development evaluation artifacts, not independently verified clinical performance.

## Local setup

Install Python 3.11+ and Node.js 22 LTS. CPU inference works, with latency depending on hardware.

```bash
git clone https://github.com/shriram-s7/auramed.git
cd auramed
python scripts/download_models.py
cd backend
python -m venv .venv
```

Activate `.venv` using `.\.venv\Scripts\Activate.ps1` on Windows PowerShell or `source .venv/bin/activate` on macOS/Linux, then:

```bash
python -m pip install -r requirements.txt
python tests/run_sqlite_server.py
```

The local demo launcher seeds fictional accounts in a new SQLite database and preserves records on restart. It is for local development. Check startup logs for successful model loading. Missing or incompatible weights leave the affected image prediction unavailable.

Backend: http://127.0.0.1:8000 · API docs: http://127.0.0.1:8000/docs

In another terminal, from the repository root:

```bash
cd frontend
npm ci
```

Copy `.env.example` to `.env` in `frontend`, then run `npm run dev`. Open http://localhost:5173. Keep `VITE_HOSTED_DEMO=false` locally. After initial setup, Windows users may use `start.bat`; the launcher clears ports 8000 and 5173, so use separate terminals if another project owns those ports.

## Tests

```bash
cd backend
python seed_db.py          # creates and seeds a local SQLite database (wipes its target)
python -m pytest tests --ignore=tests/test_training_environment.py
cd ../frontend && npm test && npm run build
```

Several backend tests assume the seeded demo database and fixed demo accounts. At the time of the merge the backend suite had **119 passing, 12 failing and 11 erroring** tests; the same 23 failed or errored on the unmerged base, so none were introduced by the merge (see `CLEANUP_LOG.md` in the parent folder for the list). `tests/test_training_environment.py` needs scikit-learn and the training scripts, which are not in `requirements.txt`.

Frontend Node tests (`node --test tests/workflow.test.js tests/hostedDemo.test.js`), run while writing this README: **14 tests, 13 passed, 1 failed**. The backend suite was not re-run here (it needs the model and training dependencies).

## Known limitations

- Two messaging paths coexist: `services/care_messaging.py` (idempotent outbox, used for booking/cancel/reschedule notices and the Care hub) and `services/notifications.py` + `appointment_reminders.py` (per-appointment reminder plans and the in-process scheduler). Run only one reminder worker; set `NOTIFICATION_SCHEDULER_ENABLED=false` when running `backend/run_message_worker.py`.
- The login routes still contain demo shortcuts (identifiers such as `123`, `doctor`, `patient`) that map to the first account of a role; a correct password is still required, but the seeded accounts use a weak demo password. Replace the seed accounts before any real deployment.
- Alembic `0001` and `0002` contain PostgreSQL-only SQL, so `alembic upgrade head` is not usable on a fresh SQLite database (the local launchers use `create_all`). Migrations `0003` onward were checked only at the file level; `0008` was upgraded/downgraded on SQLite.
- Research prototype. See the disclaimer at the top.

## Model downloads

The release includes the three runtime weights, approximately **507 MiB total**:

| Asset | Size |
|---|---:|
| breast_model.pth | 90 MiB |
| cervical_model.pth | 327 MiB |
| pcos_model.pth | 90 MiB |

Run `python scripts/download_models.py` to install them in `backend/app/ml/weights/`. It verifies SHA-256 hashes and skips matching existing files. Alternatively download them manually from the release. The cervical model exceeds GitHub’s normal file limit, so weights are release assets rather than Git blobs. Duplicate training checkpoints are not published.

[Exact sizes and checksums](backend/app/ml/weights/release-manifest.json)

## Deploy the public frontend

Use `frontend` as the Vercel project root. Its `vercel.json` builds the Vite app and supports client-side routing. Set production variables:

```dotenv
VITE_HOSTED_DEMO=true
VITE_DEMO_ACCESS=true
VITE_BACKEND_CONNECTED=false
```

This serves the saved-example demo, not the Python models. Frontend variables are public: never put secrets in `VITE_*`. For separate backend hosting, see [deploy/HOSTING.md](deploy/HOSTING.md).

## Data and training

Full training datasets, local `demo_data/`, uploaded files, local databases, secrets, virtual environments, caches and generated builds are excluded from Git. Small already-public sample/reference images, fixtures and labeled PDFs remain so the public demo is reproducible. They are not the full training corpus.

Dataset provenance stays alongside samples. Respect the original source terms for datasets and models; this repository grants no additional rights to third-party data. See [training instructions](training/README_training.md). Set your own dataset/output locations in `training/data_config.py`; the supplied paths describe the original development machine. Sample input labels do not guarantee predicted risk categories.

## Verification

```bash
cd frontend
node --test tests/workflow.test.js tests/hostedDemo.test.js
npm run build
```

Backend tests are in `backend/tests/`. Use isolated test databases. Lightweight scoring checks:

```bash
cd backend
python -m pip install pytest
python -m pytest tests/test_clinical_formulas.py tests/test_fusion_and_confidence.py
```

## Project structure

```text
backend/    API, models, scoring, reports and tests
frontend/   Role-based portals and public demo assets
training/   Training, evaluation and model metadata
deploy/     Hosting configuration and sample-export tools
scripts/    Checksum-verified model downloader
docs/       Editable presentation and product screenshot
```

## Team OncoCatch

| Member | Responsibility |
|---|---|
| S Shriram | Team lead; backend, models and fusion |
| Shreedevi S | Frontend and application integration |
| Sidharthan H | UX and patient workflow |
| Sanjay Kanna A B | Quality assurance, documentation and demo preparation |

Contact: [shriram0981234@gmail.com](mailto:shriram0981234@gmail.com)

## Roadmap

Independent clinical evaluation and calibration; secure hosted inference and protected storage; then a supervised clinic pilot measuring review time, comprehension and follow-up completion.

No open-source license has been selected. Public availability does not by itself grant unrestricted reuse. Dependencies and third-party data retain their respective licenses and terms.
