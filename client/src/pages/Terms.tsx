export default function Terms() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-primary/5 to-background py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Terms of Service</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="mb-6 text-muted-foreground">
            By accessing and using Gulf Pet Hub, you agree to be bound by these Terms of Service. If you do not 
            agree to these terms, please do not use our platform.
          </p>

          <h2 className="text-2xl font-bold mb-4">2. Use of Service</h2>
          <p className="mb-6 text-muted-foreground">
            Gulf Pet Hub provides a platform to connect pet owners with service providers across the GCC region. 
            You agree to:
          </p>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li>Provide accurate and complete information</li>
            <li>Maintain the security of your account</li>
            <li>Not use the service for any illegal purposes</li>
            <li>Not submit false or misleading listings</li>
            <li>Respect the intellectual property rights of others</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">3. Listings</h2>
          <p className="mb-6 text-muted-foreground">
            All business and pet listings are subject to approval by Gulf Pet Hub. We reserve the right to reject, 
            modify, or remove any listing that violates these terms or our community guidelines.
          </p>

          <h2 className="text-2xl font-bold mb-4">4. User Responsibilities</h2>
          <p className="mb-6 text-muted-foreground">
            As a user of Gulf Pet Hub, you are responsible for:
          </p>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li>The accuracy of your listings and information</li>
            <li>Your interactions with other users</li>
            <li>Compliance with local laws and regulations</li>
            <li>The safety and wellbeing of any pets involved in transactions</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">5. Disclaimer</h2>
          <p className="mb-6 text-muted-foreground">
            Gulf Pet Hub acts as a platform to connect users. We do not guarantee the quality, safety, or legality 
            of listings. Users engage with service providers and sellers at their own risk.
          </p>

          <h2 className="text-2xl font-bold mb-4">6. Limitation of Liability</h2>
          <p className="mb-6 text-muted-foreground">
            Gulf Pet Hub shall not be liable for any direct, indirect, incidental, or consequential damages arising 
            from your use of the platform.
          </p>

          <h2 className="text-2xl font-bold mb-4">7. Changes to Terms</h2>
          <p className="mb-6 text-muted-foreground">
            We reserve the right to modify these terms at any time. Continued use of the platform after changes 
            constitutes acceptance of the modified terms.
          </p>

          <h2 className="text-2xl font-bold mb-4">8. Contact</h2>
          <p className="mb-6 text-muted-foreground">
            For questions about these Terms of Service, please contact us through our Contact page.
          </p>
        </div>
      </div>
    </div>
  );
}
