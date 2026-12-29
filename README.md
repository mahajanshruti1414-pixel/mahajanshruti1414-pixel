# Personal portfolio

A responsive, static portfolio made with HTML, CSS, and vanilla JavaScript. No build step or framework is required.

## Run locally in VS Code

1. Open this folder in VS Code.
2. Open `index.html` in a browser, or install the **Live Server** extension and choose **Open with Live Server** for automatic refresh while editing.
3. Google Fonts and Font Awesome load from their CDNs, so those assets need an internet connection. The page itself is otherwise static.

## Personalize the portfolio

- Update the location and introduction text in `index.html` if your details change.
- Add your portrait as `images/profile.jpg`. The current hero uses an initials placeholder; to use the photo, replace the `.profile-placeholder` element in `index.html` with `<img class="profile-photo" src="images/profile.jpg" alt="Portrait of Shruti Mahajan">`.
- Add your resume PDF at `resume/resume.pdf`. The download button will then link to it.
- The AI & ML certificate is included at `certificates/shruti-aiml-certificate.pdf` and linked from the Certifications section.
- Replace the GitHub and LinkedIn placeholder text in `index.html` with links to your profiles. The contact form opens a pre-filled message in the visitor's email app using the configured contact address.
- The form validates all fields in the browser. It does not send or store messages on a server; use a form service or your own backend if you want direct submission.
- Update the education dates and achievements only with details that apply to you. Replace the sample project descriptions and add actual repository/demo URLs. Add certifications only after completing them.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to its root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your default branch and the `/(root)` folder, then save.
4. Wait for the deployment to finish. GitHub Pages will show the published site URL in the Pages settings.

Keep `index.html` at the repository root for the default Pages setup. Before publishing, verify that your resume and image files are present and that all personal links point to your profiles.
