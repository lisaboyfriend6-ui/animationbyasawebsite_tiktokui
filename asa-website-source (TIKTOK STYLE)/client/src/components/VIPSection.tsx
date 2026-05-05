import { Crown, Check } from 'lucide-react';

export default function VIPSection() {
  return (
    <div className="relative py-20 px-6 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Crown className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl font-black text-white">VIP All-Access Pass</h2>
            <Crown className="w-8 h-8 text-amber-400" />
          </div>
          <p className="text-gray-300 text-lg">
            Get unlimited access to all premium content
          </p>
        </div>

        <div className="bg-gradient-to-br from-amber-900/30 via-purple-900/20 to-indigo-900/30 border border-amber-500/30 rounded-2xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Pricing */}
            <div className="space-y-6">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-black text-amber-400">
                    25,000
                  </span>
                  <span className="text-2xl text-gray-400">MMK</span>
                </div>
                <p className="text-gray-400 line-through">30,000 MMK</p>
                <p className="text-emerald-400 font-bold mt-2">Save 5,000 MMK!</p>
              </div>

              <p className="text-gray-300">
                Lifetime access to all current and future series
              </p>

              <a
                href="https://t.me/Vivan_saikyo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-gray-900 font-bold py-4 px-6 rounded-lg transition-all shadow-lg text-center"
              >
                Get VIP Access Now
              </a>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              {[
                'ALL series included',
                'All current + future content',
                'Lifetime access',
                'Priority support',
                'Early access to new releases',
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-gray-200">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
