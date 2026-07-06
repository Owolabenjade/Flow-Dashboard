# Contributing to Stellar Flow

Welcome! We are excited that you are interested in contributing to Stellar Flow through the **Stellar Drips Wave Program**.

To ensure a smooth collaboration, please follow the steps outlined below.

## 🌊 Drips Wave Workflow

1. **Find an Issue:** 
   Browse the repository's open issues. Look for issues tagged with the `Stellar Wave` labels.
   
2. **Apply to Contribute:**
   Go to the [Drips Wave Platform](https://wave.drips.network/), sign in with GitHub, find our project, and click **Apply** on the issue you'd like to work on. 
   
3. **Claiming the Issue:**
   A project maintainer will review applications and assign the issue to a developer. Do not start working until you have been officially assigned to avoid duplicate work.

4. **Submit a Pull Request (PR):**
   * Fork the repository.
   * Create a feature branch (e.g., `git checkout -b feature/issue-12-dark-mode`).
   * Make your changes. Ensure code builds and doesn't introduce console errors.
   * Submit a PR to our `main` branch.
   * **Crucial:** In your PR description, link to the issue by adding `Closes #<issue_number>` (e.g., `Closes #12`).

5. **Review & Merging:**
   A maintainer will review your code. Once approved and merged, the Drips Wave system will automatically process points towards your reward payout!

## 💻 Local Code Guidelines

- **Vanilla CSS:** We use standard CSS styling inside `src/index.css`. Please declare any new custom styles or utility tokens inside this sheet under their appropriate section.
- **Component Design:** Keep your React components functional and clean. Avoid importing external styling frameworks like Tailwind.
- **Console Log Hygiene:** Ensure no residual debugging statements (`console.log`) are left in your production-bound code.
