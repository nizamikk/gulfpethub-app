export default function Privacy() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Privacy Policy</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
          <p className="mb-6">
            Gulf Pet Hub collects information to provide better services to our users. We collect:
          </p>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li>Account information (name, email, phone number)</li>
            <li>Business listing information (business name, location, services)</li>
            <li>Pet listing information (pet details, photos, contact information)</li>
            <li>Usage data and analytics</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
          <p className="mb-6 text-muted-foreground">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li>Provide and maintain our services</li>
            <li>Connect pet owners with service providers</li>
            <li>Improve and optimize our platform</li>
            <li>Send you updates and notifications</li>
            <li>Ensure the safety and security of our platform</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">3. Information Sharing</h2>
          <p className="mb-6 text-muted-foreground">
            We do not sell your personal information. We may share information with:
          </p>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li>Other users as part of your public listing</li>
            <li>Service providers who help us operate our platform</li>
            <li>Law enforcement when required by law</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">4. Data Security</h2>
          <p className="mb-6 text-muted-foreground">
            We implement appropriate security measures to protect your personal information. However, no method 
            of transmission over the internet is 100% secure.
          </p>

          <h2 className="text-2xl font-bold mb-4">5. Your Rights</h2>
          <p className="mb-6 text-muted-foreground">
            You have the right to access, update, or delete your personal information at any time through your 
            account settings or by contacting us.
          </p>

          <h2 className="text-2xl font-bold mb-4">6. Contact Us</h2>
          <p className="mb-6 text-muted-foreground">
            If you have questions about this Privacy Policy, please contact us through our Contact page.
          </p>
        </div>
      </div>
    </div>
  );
}
