const meta = { title: "Casa di Oliva / Editorial states" };
export default meta;

export const TestimonialsEmpty = {
  render: () => (
    <section className="shell section" aria-label="Testimonials editorial state">
      <p className="eyebrow">Editorial preview only</p>
      <h2>Guest testimonials</h2>
      <div className="empty-state">
        <p>No verified testimonials have been supplied. This section is hidden from visitors.</p>
        <p>Before publishing, add the approved quote, approved attribution and source.</p>
      </div>
    </section>
  ),
};
