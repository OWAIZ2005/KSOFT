#!/usr/bin/env python3
"""Downloads the images listed below into ./ksoft-images/<page>/. Run: python download_ksoft_images.py
The images belong to K-Soft, its partners or stock libraries. Use them only with permission."""
import os, shutil, time, urllib.request
os.chdir(os.path.dirname(os.path.abspath(__file__)))  # save next to this script
IMAGES = [
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Display_Banner02.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/Header_Logo.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/android-chrome-384x384-1.png"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/Header_Logo-1.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Banner02.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Banner01.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Banner03.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/3pl.webp"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Display_Banner01.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Display_Banner03.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/technological-futuristic-holograms-logistics-means-transport-2-scaled.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2025/11/F5GoldPartner_Banner.fw_-4.png"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Section02_Image01.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/cyber-security-qvl1xmzcfs1jq46jsrkqgqcqn41zj34v2o56j3pnjo.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/applications-qvl1xk5tv9xoraan98cur92cuyfvvzto2a6q39tu2c.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/WebSecurity-qvl1xqqp746p0k136t78qpel0njgdvjsf6r4g7k2us.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/cloud-security-qvl1xl3o23yz2w9a3qrhbqttgcb93oxeeeu7kjsfw4.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/endpoint-security-qvl1xov0tg44dc3thsdzlpvntvspyhcbqxg5hnmv78.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/internet-security-qvl1xpsv0a5eoy2gcasm67n4f9o366g2323myxlh10.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/digital-security-qvl1xnx6mm2u1q56n9zd18478hxcqs8lesso0do9dg.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/elementor/thumbs/copyright-qvl1xm1i8y09ei7wy963w8la1q6mbe14qjhp1tr1pw.jpg"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/24-hours_4233794.png"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/shield_14958750.png"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/technical-support_12124637.png"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/teamwork_3942359.png"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/02/K-Soft_Brandmark_White.png"
 ],
 [
  "Home, header and footer",
  "https://www.ksoftme.com/wp-content/uploads/2024/02/F5GoldLogo.fw_-2.png"
 ],
 [
  "Careers",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/photo-1516321318423-f06f85e504b3.avif"
 ],
 [
  "Careers",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/photo-1516321497487-e288fb19713f.avif"
 ],
 [
  "Careers",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/photo-1521737604893-d14cc237f11d.avif"
 ],
 [
  "Careers",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/photo-1552664730-d307ca884978.avif"
 ],
 [
  "Careers",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/photo-1519389950473-47ba0277781c.avif"
 ],
 [
  "Cargo and logistics",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Screenshot-2026-05-20-103819.png"
 ],
 [
  "Cargo and logistics",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Screenshot-2026-05-21-154747.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/TEAM02.fw_-1.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/Anas_New.jpg"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/Nelgin_NEw.jpg"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/10/najma-grayscale-gray-background.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/ApplicationDeliveryControllers.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/NextGenerationFirewalls.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/WebApplicationFirewall.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/DDOSSolution.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/ManagedExtendedDetectionResponse.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/PrivilegedAcessManagement.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/SecureWebGateway.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/EmailSecurity.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/SecureBackup.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/DLP-Solution.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/NDR.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/NAC-SOLUTION.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/VMS.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/GHS.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/CCS.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/LIMS.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/WhyChooseUS-01.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/WhyChooseUS-02.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/WhyChooseUS-03.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/WhyChooseUS-04.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/WhyChoose-us.fw_.png"
 ],
 [
  "Our team",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/kSOFT_launch-150x150.jpg"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/08/OC_002.fw_.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/IMG_9477.jpg"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/08/target.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/08/opportunity.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/08/values.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/Banking-Finance.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/Education.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/government-building.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/Oil-Gas_02.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/Enterprises.png"
 ],
 [
  "About",
  "https://www.ksoftme.com/wp-content/uploads/2024/09/logistic.png"
 ],
 [
  "About",
  "http://faithinpixel.com/wp-content/uploads/2024/08/testimonial_img-2.jpeg"
 ],
 [
  "About",
  "http://faithinpixel.com/wp-content/uploads/2024/08/Testimonial_img-3-2.jpeg"
 ],
 [
  "About",
  "http://faithinpixel.com/wp-content/uploads/2024/08/Testimonial_img-1-2-1.jpeg"
 ],
 [
  "Pipeline",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/NewCentury-MISTRAS-Cobranded-Logo-1.png"
 ],
 [
  "Pipeline",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/pipeline-integrity-management-v-e1608551005718.jpg"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/output-onlinepngtools-1.png"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/PCMS_Page_Slider.jpg"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/PCMS_Page_Slider_3.jpg"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/PCMS_Page_Slider_4.jpg"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/PCMS_Page_Slider2.jpg"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/PCMS_Page_Slider5.jpg"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/PCMS_Page_Slider6.jpg"
 ],
 [
  "Plant condition",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/E2G-1.jpg"
 ],
 [
  "Application solutions",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Applications-1-768x146-1.png"
 ],
 [
  "Application solutions",
  "https://faithinpixel.com/wp-content/uploads/2023/08/Northwest.fw_.png"
 ],
 [
  "Application solutions",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OP_CamoAnalytics.png"
 ],
 [
  "Application solutions",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OC_sendQuick.fw_-1.png"
 ],
 [
  "Application solutions",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OP_KaleLogistics.png"
 ],
 [
  "Application solutions",
  "https://faithinpixel.com/wp-content/uploads/2023/08/OC_Graphon.png"
 ],
 [
  "Application solutions",
  "https://faithinpixel.com/wp-content/uploads/2023/08/OC_Spirion.fw_.png"
 ],
 [
  "Integration Manager",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/ThermoIM-300x101-1.png"
 ],
 [
  "Integration Manager",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/IntergrationManager.png"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/TestingCalibration.jpg"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Petrochemical.jpg"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Pharmaceutical.jpg"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Environment.jpg"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Healthcare.jpg"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Minerals.jpg"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Forensic.jpg"
 ],
 [
  "Lab automation",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/LifeScience.jpg"
 ],
 [
  "DDoS",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/F5Silverline.png"
 ],
 [
  "Application security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/ApplicationSecurity.png"
 ],
 [
  "Application security",
  "https://faithinpixel.com/wp-content/uploads/2023/08/ApplicationSecurity.png"
 ],
 [
  "Application security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OC_F5-1.png"
 ],
 [
  "Application security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/ShapeDefence.png"
 ],
 [
  "Web security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OC_BlueCoat-1.png"
 ],
 [
  "Web security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OC_ForcePoint-2.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/Fortinet.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/02/NetSkope.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/OC_Veeam-1.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/MasterCard_OP.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/crowe.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/trendMicro.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Bitdefender.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/BeyongTrust.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/SentinelOne.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/SendQuick_OP.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2024/10/OC_Broadcom.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/AWS.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Forcepoint.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Delina.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Procol.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Anomali.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Algosec.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/05/Kale_OP.fw_.png"
 ],
 [
  "Partners",
  "https://www.ksoftme.com/wp-content/uploads/2026/02/Revol.fw_.png"
 ],
 [
  "Network security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/Network-Security-2-2.png"
 ],
 [
  "Network security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OC_chechpoiny-1.png"
 ],
 [
  "Network security",
  "https://www.ksoftme.com/wp-content/uploads/2023/08/OCFortinet-e1605262548559.png"
 ]
]
ok, failed, seen = 0, [], set()
for i, (page, url) in enumerate(IMAGES, 1):
    folder = os.path.join("ksoft-images", page.replace(",", "").replace(" ", "-"))
    os.makedirs(folder, exist_ok=True)
    name = os.path.basename(url)
    path = os.path.join(folder, name)
    if path in seen:  # same file name from another host
        path = os.path.join(folder, "alt-" + name)
    seen.add(path)
    print(f"[{i}/{len(IMAGES)}] {name}", end=" ", flush=True)
    if os.path.exists(path) and os.path.getsize(path) > 0:
        ok += 1
        print("already saved", flush=True)
        continue
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=30) as r:
            data = r.read(15_000_000)
            if not r.headers.get_content_type().startswith("image/"):
                raise ValueError("not an image")
        with open(path, "wb") as f:
            f.write(data)
        ok += 1
        print("saved", flush=True)
    except Exception as e:
        failed.append((url, str(e)))
        print("FAILED", e, flush=True)
    time.sleep(0.5)
print(f"Saved {ok} of {len(IMAGES)} images")
for url, err in failed:
    print("Failed:", url, err)

LOGOS = ["Header_Logo.jpg", "Header_Logo-1.jpg", "K-Soft_Brandmark_White.png", "android-chrome-384x384-1.png"]
os.makedirs("logo", exist_ok=True)
for name in LOGOS:
    src = os.path.join("ksoft-images", "Home-header-and-footer", name)
    if os.path.exists(src):
        shutil.copy(src, os.path.join("logo", name))
        print("Logo saved:", name)
    else:
        print("Logo missing:", name)
