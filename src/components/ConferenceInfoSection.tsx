import React from 'react';
import { Calendar, MapPin, Users, HelpCircle, Check, Smartphone, FileCheck } from 'lucide-react';

interface ConferenceInfoSectionProps {
  onRegisterClick: () => void;
  ticketPrice: number;
  currency: string;
}

export const ConferenceInfoSection: React.FC<ConferenceInfoSectionProps> = ({
  onRegisterClick,
  ticketPrice,
  currency,
}) => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Conference Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#f3f8fd] to-white border border-blue-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#123c69] text-white flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-blue-200" />
            </div>
            <h3 className="text-lg font-bold text-[#103254]">3 Days of Debate</h3>
            <p className="text-sm font-semibold text-[#1f64aa] mt-1">4–6 February 2027</p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Three intensive days of opening ceremonies, moderated caucuses, resolution drafting, and closing gala.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#f3f8fd] to-white border border-blue-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#123c69] text-white flex items-center justify-center mb-4">
              <MapPin className="w-6 h-6 text-blue-200" />
            </div>
            <h3 className="text-lg font-bold text-[#103254]">Cairo, Egypt</h3>
            <p className="text-sm font-semibold text-[#1f64aa] mt-1">Diplomatic Capital Venue</p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Convened at an accredited diplomatic venue equipped with state-of-the-art committee auditoriums.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#f3f8fd] to-white border border-blue-100 shadow-xs">
            <div className="w-12 h-12 rounded-xl bg-[#123c69] text-white flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-blue-200" />
            </div>
            <h3 className="text-lg font-bold text-[#103254]">Grades 7 to 12</h3>
            <p className="text-sm font-semibold text-[#1f64aa] mt-1">Junior & Senior Divisions</p>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Open to middle and high school students across all educational curricula (American, British, IB, National).
            </p>
          </div>
        </div>

        {/* Schedule & Agenda Table */}
        <div className="bg-[#f8fbfe] border border-blue-100 rounded-2xl p-6 sm:p-8 mb-16 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-blue-200/60 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
                Official Conference Timeline
              </span>
              <h2 className="text-2xl font-bold text-[#103254] mt-1">Schedule Overview</h2>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-100 text-xs font-bold text-[#123c69]">
              <span>MILSMUN 2026–2027</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {/* Day 1 */}
            <div className="bg-white p-5 rounded-xl border border-blue-100">
              <div className="flex items-center justify-between mb-3">
                <span className="font-extrabold text-[#123c69] text-base">Day 1</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  4 February 2027
                </span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>08:30 – Delegate Registration & Welcome Kit</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>10:00 – Opening Ceremony & Keynote Address</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>12:30 – Committee Session I: Agenda Setting</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>15:00 – Moderated Caucus & Position Speeches</span>
                </li>
              </ul>
            </div>

            {/* Day 2 */}
            <div className="bg-white p-5 rounded-xl border border-blue-100">
              <div className="flex items-center justify-between mb-3">
                <span className="font-extrabold text-[#123c69] text-base">Day 2</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  5 February 2027
                </span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>09:00 – Committee Session II: Unmoderated Caucusing</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>11:30 – Working Paper Drafting & Bloc Alliances</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>14:00 – Draft Resolution Introduction</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>16:30 – Crisis Updates & Amendments Debate</span>
                </li>
              </ul>
            </div>

            {/* Day 3 */}
            <div className="bg-white p-5 rounded-xl border border-blue-100">
              <div className="flex items-center justify-between mb-3">
                <span className="font-extrabold text-[#123c69] text-base">Day 3</span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  6 February 2027
                </span>
              </div>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>09:30 – Final Committee Session: Voting Procedures</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>12:00 – Plenary Session & Resolution Ratification</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>14:30 – Closing Ceremony & Best Delegate Awards</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
                  <span>16:30 – Certificate Distribution & Adjournment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-[#103254]">Frequently Asked Questions</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Important details about delegate registration, InstaPay verification, and credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white border border-blue-100 shadow-xs">
              <h4 className="text-sm font-bold text-[#103254] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                How do I know my registration was received?
              </h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Immediately upon completing Step 4 and submitting your payment screenshot, you will be shown your unique Registration ID (e.g., MILSMUN-2027-XXXXXX). All delegate records are securely logged into our Google Sheets registry and receipt screenshots are archived to Google Drive.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-blue-100 shadow-xs">
              <h4 className="text-sm font-bold text-[#103254] flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-blue-600 shrink-0" />
                Why does my status say "PENDING PAYMENT VERIFICATION"?
              </h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Per official conference policy, an uploaded screenshot is an initial proof of payment that must be manually audited and matched with bank statements by the organizing finance committee. Once confirmed, your status will change to VERIFIED.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-blue-100 shadow-xs">
              <h4 className="text-sm font-bold text-[#103254] flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-blue-600 shrink-0" />
                What file types and sizes are supported for receipts?
              </h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                We accept JPG, JPEG, PNG, and PDF files. To ensure rapid serverless upload across mobile and desktop connections, files must be under 3 MB.
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-blue-100 shadow-xs">
              <h4 className="text-sm font-bold text-[#103254] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                Can I participate if this is my first MUN conference?
              </h4>
              <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                Yes! MILSMUN welcomes delegates of all experience levels. Step 3 includes an option for first-time delegates, and preparatory delegate guides and training workshops are provided prior to Day 1.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
