# Cloud Learnership Portfolio

This is Nompilo Eugenia Mchunu's separate portfolio for the Nedbank cloud
learnership, Cloud Data Solutions Accelerator programme, capstone, learning
reflections and supporting evidence.
Its skills section separates technical skills practised through the 12-week
programme from the cloud architecture, transaction-processing, testing and
delivery skills applied in the FinTrust team capstone.

The site is independent from the existing professional profile. It also keeps
the existing capstone application separate from the weekly learning record:

- Existing capstone application: <https://github.com/Nompil/fintrust>
- Capstone AWS demonstration: <https://qzgzopn8o4.execute-api.af-south-1.amazonaws.com/dev/>
- Weeks 1-12 learning record: <https://github.com/Nompil/fintrust-cloud-portfolio>
- Existing professional profile: <https://nompil.github.io/My-Profile/>
- Cloud learnership portfolio: <https://nompil.github.io/Cloud-Learnership-Portfolio/>

The site also introduces a proposed responsible ML/AI project inspired by
reflection on consequential results. It is explicitly marked as not yet built
or trained. The proposed work uses public or synthetic data, evaluates model
quality and fairness across groups, tests mitigations and documents trade-offs
and limitations rather than claiming perfect neutrality.
The certification section separately lists the Microsoft Azure Fundamentals
(AZ-900) exam planned for January 2027 as in progress, not earned.

## Publishing

The frontend is published on GitHub Pages. The Express API lives in `backend/`
and is configured as a Render Blueprint in `render.yaml`. The Q&A uses curated
portfolio answers; it does not call an AI provider.

To provision the API, connect this repository to Render and create a Blueprint
from `render.yaml`. The Blueprint configures a free Node web service, installs
the locked dependencies, starts the API and checks `/api/health`. Its CORS
allowlist permits the GitHub Pages origin. Render's free service may spin down
after inactivity, so the first request after a quiet period can take longer.
Because this Blueprint uses the public repository URL, publish backend changes
with **Manual Deploy → Deploy latest commit** in the Render dashboard after
pushing them to GitHub.

The portfolio points to the service URL configured in `index.html` under the
`api-base-url` meta tag. If Render assigns a different service URL, update that
value to the service URL followed by `/api`.

The `assets/` directory contains the supplied Praesignis completion certificate,
CloudLabs completion record, AWS Solutions Architect badge image and cloud
computing certificate. The live badge is linked to Credly for verification.
