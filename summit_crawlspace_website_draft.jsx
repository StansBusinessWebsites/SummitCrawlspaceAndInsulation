import React from "react";
import { motion } from "framer-motion";
import { Phone, ShieldCheck, Mountain, Home, Wrench, Droplets, Trash2, MapPin, CheckCircle, MessageCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function SummitCrawlspaceWebsite() {
  const services = [
    {
      icon: <Wrench className="h-7 w-7" />,
      title: "Crawlspace Insulation",
      text: "Replace old, sagging, damaged, or missing insulation with new batts installed properly for mountain homes."
    },
    {
      icon: <Trash2 className="h-7 w-7" />,
      title: "Old Insulation Removal",
      text: "Removal of dirty, fallen, wet, or outdated insulation so your crawlspace can be cleaned up before new work begins."
    },
    {
      icon: <Droplets className="h-7 w-7" />,
      title: "Vapor Barrier Installation",
      text: "Ground vapor barriers to help control moisture, protect the crawlspace, and improve the overall condition under your home."
    },
    {
      icon: <ShieldCheck className="h-7 w-7" />,
      title: "Crawlspace Cleanup",
      text: "Clean up fallen insulation, debris, and messy under-house areas to help make the space safer and easier to inspect."
    }
  ];

  const areas = ["Franklin", "Sylva", "Cullowhee", "Waynesville", "Highlands", "Cashiers", "Macon County", "Jackson County", "Haywood County", "Surrounding Mountain Communities"];

  const phoneNumber = "828-331-1066";
  const beforeAfterImage = "/mnt/data/ChatGPT Image May 15, 2026, 10_35_36 PM.png";

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-stone-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-stone-900 text-stone-50 shadow-sm">
              <Mountain className="h-6 w-6" />
            </div>
            <div>
              <p className="text-lg font-bold leading-tight">Summit Crawlspace</p>
              <p className="text-xs font-medium uppercase tracking-wide text-stone-500">& Insulation</p>
            </div>
          </div>

          <div className="hidden items-center gap-7 text-sm font-medium text-stone-700 md:flex">
            <a href="#services" className="hover:text-stone-950">Services</a>
            <a href="#process" className="hover:text-stone-950">Process</a>
            <a href="#areas" className="hover:text-stone-950">Service Area</a>
            <a href="#contact" className="hover:text-stone-950">Contact</a>
          </div>

          <Button className="hidden rounded-2xl bg-stone-900 px-5 text-stone-50 hover:bg-stone-800 md:inline-flex" asChild>
            <a href={`tel:${phoneNumber.replace(/-/g, "")}`}>
              <Phone className="mr-2 h-4 w-4" /> {phoneNumber}
            </a>
          </Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-stone-950 via-stone-900 to-emerald-950 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute -left-20 top-16 h-72 w-72 rounded-full bg-emerald-500 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-amber-400 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-stone-100">
                <MapPin className="h-4 w-4" /> Serving Western NC Mountain Communities
              </div>
              <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
                Crawlspace Insulation, Removal & Vapor Barriers in the NC Mountains
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-200">
                Summit Crawlspace and Insulation helps homeowners clean up old crawlspaces, replace damaged insulation, and protect the space under their home with quality vapor barrier work. We serve Franklin, Sylva, Cullowhee, Waynesville, and the surrounding mountain communities.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="rounded-2xl bg-emerald-500 px-7 text-base font-bold text-stone-950 hover:bg-emerald-400" asChild>
                  <a href={`tel:${phoneNumber.replace(/-/g, "")}`}>
                    <Phone className="mr-2 h-5 w-5" /> Call/Text: {phoneNumber}
                  </a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-2xl border-white/30 bg-white/10 px-7 text-base font-bold text-white hover:bg-white/20">
                  See Our Services
                </Button>
              </div>

              <div className="mt-8 grid gap-3 text-sm text-stone-200 sm:grid-cols-3">
                <div className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-emerald-400" /> Free estimates</div>
                <div className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-emerald-400" /> Local mountain service</div>
                <div className="flex items-center gap-2"><CheckCircle className="h-5 w-5 text-emerald-400" /> Affordable pricing</div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
              <Card className="overflow-hidden rounded-3xl border-white/10 bg-white/10 shadow-2xl backdrop-blur">
                <CardContent className="p-0">
                  <img
                    src={beforeAfterImage}
                    alt="Before and after crawlspace insulation replacement and vapor barrier installation"
                    className="h-auto w-full object-cover"
                  />
                  <div className="bg-stone-950/80 p-6">
                    <div className="flex items-start gap-4">
                      <Home className="mt-1 h-7 w-7 text-emerald-400" />
                      <div>
                        <h3 className="text-xl font-bold">Real before-and-after style transformation.</h3>
                        <p className="mt-2 text-sm leading-6 text-stone-300">From falling insulation and messy ground cover to fresh insulation and a cleaner vapor barrier, this is the kind of improvement homeowners want under their house.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-5 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">What We Do</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Crawlspace services that clean, protect, and improve your home</h2>
            <p className="mt-5 text-lg leading-8 text-stone-600">Whether your insulation is falling down, your vapor barrier is missing, or your crawlspace just needs a fresh start, we can help you get it handled.</p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.title} className="rounded-3xl border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <CardContent className="p-7">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-3 leading-7 text-stone-600">{service.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1fr_1.2fr] md:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">About Summit</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Local college students working hard for local homeowners</h2>
            </div>
            <Card className="rounded-3xl border-stone-200 bg-stone-50 shadow-sm">
              <CardContent className="p-8">
                <p className="text-lg leading-8 text-stone-700">Summit Crawlspace and Insulation is run by 2 college student locals who are hard-working and serious about helping homeowners with all of their crawlspace needs. We know Western North Carolina homes, mountain crawlspaces, and the importance of honest communication, affordable pricing, and dependable work.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="bg-stone-50 py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-2">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Why It Matters</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">A neglected crawlspace can affect more than just the space under your house</h2>
              <p className="mt-5 text-lg leading-8 text-stone-600">Old or damaged crawlspace insulation can make floors uncomfortable, create messy conditions, and allow moisture problems to get worse over time. A cleaner crawlspace helps make future inspections and repairs easier too.</p>
            </div>

            <div className="grid gap-4">
              {[
                "Sagging or missing insulation",
                "Old yellow insulation falling onto the ground",
                "Damp or dirty crawlspace conditions",
                "Missing or torn vapor barrier",
                "Exposed subfloor areas under the home",
                "Messy crawlspaces that need cleaned before repairs"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-stone-50 p-4">
                  <CheckCircle className="h-5 w-5 shrink-0 text-emerald-700" />
                  <p className="font-medium text-stone-800">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-5 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">Simple Process</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">From quick estimate to cleaner crawlspace</h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["1", "Send photos or schedule a look", "Text us photos of your crawlspace or schedule a time for us to inspect the job."],
              ["2", "Get a clear estimate", "We’ll explain the work needed for insulation, removal, vapor barrier, or cleanup."],
              ["3", "We complete the work", "We remove old material, install what’s needed, and leave the space cleaner than we found it."]
            ].map(([num, title, text]) => (
              <Card key={num} className="rounded-3xl border-stone-200 bg-white shadow-sm">
                <CardContent className="p-8">
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-900 text-lg font-bold text-white">{num}</div>
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <p className="mt-3 leading-7 text-stone-600">{text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="areas" className="bg-stone-900 py-20 text-white">
          <div className="mx-auto max-w-7xl px-5">
            <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-center">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">Service Area</p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Serving homeowners across Western North Carolina</h2>
                <p className="mt-5 text-lg leading-8 text-stone-300">We focus on Franklin, Sylva, Cullowhee, Waynesville, and the surrounding mountain communities where crawlspaces are common and moisture protection matters.</p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {areas.map((area) => (
                  <div key={area} className="rounded-2xl border border-white/10 bg-white/10 p-4 text-center font-semibold text-stone-100">
                    {area}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-emerald-50 py-20">
          <div className="mx-auto max-w-7xl px-5">
            <Card className="rounded-3xl border-emerald-200 bg-white shadow-sm">
              <CardContent className="grid gap-8 p-8 md:grid-cols-[1fr_1.3fr] md:p-12">
                <div>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                    <Star className="h-7 w-7" />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Why choose Summit?</h2>
                  <p className="mt-4 leading-8 text-stone-600">We are built around practical, honest crawlspace work for local homes. As 2 hard-working college student locals, our goal is to give homeowners an affordable option without making the process complicated.</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    "Straightforward pricing",
                    "Good communication",
                    "Photo-friendly estimates",
                    "2 college student locals",
                    "Insulation and vapor barrier options",
                    "Clean, practical workmanship"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl bg-stone-50 p-4">
                      <CheckCircle className="h-5 w-5 shrink-0 text-emerald-700" />
                      <p className="font-semibold">{item}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="contact" className="bg-stone-950 px-5 py-20 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-300">Free Estimate</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">Ready to clean up your crawlspace?</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-stone-300">Call or text Summit Crawlspace and Insulation for a free estimate. Send a few photos of your crawlspace and we’ll help you figure out what it needs.</p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Button size="lg" className="rounded-2xl bg-emerald-500 px-8 text-base font-bold text-stone-950 hover:bg-emerald-400">
                <Phone className="mr-2 h-5 w-5" /> Call/Text: {phoneNumber}
              </Button>
              <Button size="lg" variant="outline" className="rounded-2xl border-white/30 bg-white/10 px-8 text-base font-bold text-white hover:bg-white/20">
                <MessageCircle className="mr-2 h-5 w-5" /> Request an Estimate
              </Button>
            </div>

            <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 text-left">
              <h3 className="text-xl font-bold">What to send for a faster estimate:</h3>
              <div className="mt-4 grid gap-3 text-stone-300 md:grid-cols-2">
                <p>• A few photos of the crawlspace</p>
                <p>• Approximate square footage of the home</p>
                <p>• Whether old insulation needs removed</p>
                <p>• Whether you want a vapor barrier installed</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-800 bg-stone-950 px-5 py-8 text-stone-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm md:flex-row">
          <p>© 2026 Summit Crawlspace and Insulation. All rights reserved.</p>
          <p>Serving Franklin, Sylva, Cullowhee, Waynesville & surrounding mountain communities. Call/Text: {phoneNumber}</p>
        </div>
      </footer>
    </div>
  );
}
