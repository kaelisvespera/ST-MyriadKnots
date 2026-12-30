import { T as __xT, R as __xR } from "./textTable.js?v=2.0.8-tt-perf.25";
import { a as e, i as t } from "./qianchuang-static~index~qianchuang-view-qelJP8_h.js?v=2.0.8-tt-perf.25";
var n = new TextEncoder();
function r(e) {
    return typeof e == __xT("MJ00jpZ0x3KtWjlG") && __xR("EA-dMEtSAzHF7ApO2CToDh_EpkuFDmfCUQfzT9lGGw17gGTVJJo7xM3930LuxQiyPl14FA_KmGkE9klOs38bLZn1fjyMGuV_nR6gRv7XTrDQoMGXr6VY2ZU5ZY0CZ9h0Ra6oPRVj_2AmIsDic6gZl2csd0e3SAOE4JVSeSPOGGMZpaePpq-0cFH0GGWRcrUaOQ0", "i").test(e);
}
function i() {
    if (typeof globalThis.crypto?.randomUUID == __xT("RDlM-oasRUK6sEp1svQZNr"))
        return globalThis.crypto.randomUUID();
    throw Error(__xT("jZ9K_B74K0vIE9sq1p8qxAOo_1m0sXkFKS5wU0"));
}
async function a(e) {
    return o(n.encode(String(e)));
}
async function o(e) {
    let t = e instanceof Uint8Array ? e : new Uint8Array(e);
    if (globalThis.crypto?.subtle) {
        let e = await globalThis.crypto.subtle.digest(__xT("4GBDGG-_D5FSwCs89ID"), t), n = new Uint8Array(e);
        return typeof n.toHex == __xT("RDlM-oasRUK6sEp1svQZNr") ? n.toHex() : [...n].map((e) => e.toString(16).padStart(2, __xT("ckF"))).join("");
    }
    return globalThis.SillyTavern.libs.sha256(t);
}
var s = __xT("Cvt1sqtNv8dE5u-EfxZAXNqQT_oHIlYSoIvEwO5TaTfI0WJLFD3_qPDIXnSFGRWQGe-2pUVZ0UcNQ1ZNA-VEjcXRxXelphSraYuqSacRHlp2dcxrudZWjmkR8R1ZvHq0jwMzCkt8kXlS_sHmfJA84VXOqbI-yMjrxDWQR8EDZKgMlXwIcgcMT4WED7CV3AfjlxLQDy9Yswv7AoXfj5qFXwk414TAtbHfkXyhGWMaS7bNsgvc3zT6wBg2Lq9YX_HHeZJ5_e_Q9QNMx_3iuCWjZqWIXdZzhACBg9Y2QVa9n09sl6aJNE2DMMdBu-56rPrC37kWDUObsrq-p79D-MVjW9zG0bem4iwzeSNqjsr8JFyFhI-MGL92JCVD4QkL6SjBcjsUYFSEJN2UQ4R2r1uyJCtu3EYyp9PdPoHw6sGGSWFN87cMIoMsVZFwHAnjjfH1LgHSMJV7Q9tRVVDlrouFXnTx7LL2f9Yj4AQiEtF6MgYE1xlHQhhSrdUnEm1GubqYPEULpnN-PVptSXA6jcuLtzM1EIh527Lon-OX8xmY85rDaeyEpajMto1kPWA1N4vvYKswTYwsSre0duXVhbVkvEMoYIFpqMEzA9-_XdKA5rVGcv4pwl7B2GcPyA9uhvx6gLYXuEXJHb2EBaZuloOqv6mDv0C0dmPyw5HWi8tu0mXzqS2LwCDnup_ItEw6U6_bXyYwtGfaDtoH_t4cvkHgcZLbEM1ljVHDu-9Sp7j4VEYGpwSUokacnJfPuggrtcXDYrVenzAdiiGN1Pvg2gCWALuaanf4LS1ubaSe2HRcC7oHZHK9sSjkXj9OPnqvhNGaRYTu1xHEGHmlKNh5Myzmg9W10CL25UBSLCMrG10aPHDFA1scxGsAqIGTjQcPqZrzeBPps6hm12Z-XSqZ74egdzzDthSJyaX42J5bb2WRRUnZe-J5AfUaMPpUzHQz1v4fuFpSSUD2LNKUkpiLSHAivJ5x4-Ed0v8kaJdl3COSojKQCD776QY4wy3I15TD2wjMLJgRYDadt5RmReApZOoBJl83Ats_tTvJa-17BD63JOn1e9ip6E2pRrowS7LeYwPprP_JEFpJqM7WivEr5rQE3SvpoRRHQOntGu8xOGkUZPLNKmDoyO_XJgm-RsAMramTdgVzJlSVyZJbl_jWU8JNnJDgpgGmPj9IFPpHqjn1b8hLH-bT-fZE9kGEElToEAsFY-sJrL0HosxdahGlD-Wu1PsdV6Q1foSwYxImsgLFl1s5cSPSoN6CgkFqI6nBROgV8nuJHOnpc-cwkNVEklM80gzTuJxPowqrdXVfrIZSE8Hs0zX7R9A__tZMgbdBxx0VkMdtKRLliWSqXjNjXKuz3c2UAfbpN2CBPxYzH65eeEtHoiowFRbm62PUAgJXR0AAIt4D0Llg1i5WVyf0FjD7n-Foc-EvveBkY8dCbzj9Mk5VK4zZFTBRa9g26nH9BmMT3mzJyX5fVXzyYIwG359vl496FDK0AEZS78QokQmq4a344Z6mrU3VU3JtYmW1-9cxQ7LM3azaTTJCBeLrJ2WHdV9uZqJ8wBPWxnLCQqvvdGf6cFC5DTBVyWyAbmrgC4XtOdKOllxNxvpA_gws7irUOhrEnLdQ_m2giBLSLe1GAJrGiPtoqPxcsIopXVRfalo8twz4i_fWNRxaqWi8jtMUro6peeTQb11fX-ewoD8g8tWaB_4Hia-IXEiZrYE_KTeel8eLRMZSuCrNmJxlV0WLhUz_eot1qzpbXWekCZBqFycYcUDeWX2KoQA7q8AMoU7So_GyEdW8davrBRfYwYgT5PJCgUPy99QhBgIfAeB9wmU6dgxn3e8ZHntZxAxCW_7tnZNsuL61qTsq1p3U09cAKNYinXuwcVU-wgh12Samqip0eNBOzjzLiLge58Gz0E23sQnb1tdheopOX6uhHLQsDAGa5HpYpU2Yb0J6Xs2eBZjfLL_kskpI20Z4SbADCHU5HO3zGTVCLPNQkVKvjxQ2VSTbgOJbQzL50iUpCxVj9QWCZ5ivPZACrFmOxT_vbdTPiA3uMJXsOUGC3QM700OHx0YJ9xSGkjCZwOIZsUOFuLNqkXKJ6pTxOKS-G8HQYsEaT-8dqAi9NPLpX6e97kHTsJHT5OpVXUPyr9WvnEZ6MZ9_hN0TzZ3rDd2NJ_g-XXkaGsDvkBj19tgX4WLWz-eG767UYCwgIxRMG6MSr7cl16Uxpi9UTH-10bbe9kq6WLxIwGSqQ0qhiDQra2Qlc4gDHhe3-UheKkR4Q2JmUWIaFKAmQ7W7MyRZ-pZJCj9P9awij3r0jeVHt4gScesChRqsTfkXbUhYPSnwW3lAPpgAcaxv48uTJ1xjre-HyCa4_SDukycedZPMvq3UScSUP_gOn9wdJGdqs4WlhiqW1IdA-7AIDJs7yJjRe8v9OcPsWdxlR6x54o4-PwwlkTWhst9hwPDKgePCYrFFsFTBKYiWHZM1V5g1wFkGnhwXFqIK62xI3HJWiihw8ChdJ9BFypggfezenkhB6BZ7Xuha_BugNVUTpwfANLQNf37OJVM6SarU2oyFARZ2qRq6iy4IDLQziEGhWFO3ZSLooVN9rfx4IcY3HHxbAPcfzm9yfmItoJrbz3j4JLPphZ7uk_bSWMkQG16A4of4XnCKj2G0-CUdngZlZODGuZHfqi5OjLWKznD3kc1bYEzIVLJ3qkrrPlemiNu09pSHNNZB1y-obNSPGRaxD_-G4LwcgVvtB80tNajkFYwYCTy2mKuyipSk6Zeg-zgCuNcrOtfzYp2-Ai_pWQh_xN335wqrguhzUkv8NuSVdNFQlWo0odmI8Yy8n26sftNRze0q0XuElhMPAGeYVhzvpO24BrySwDQ769RIRdh-I6t5j93p3mzwTDz5xBdCT10iJJDm4rBIsqjFoudcpSMUsJMkBqSH8b56Amv8M0ZCLci7wQwsp_BlK69HsxyirHvKapG4dg8bgaZRWAs8FqWBbUYyV0Qy00j6RDkJ2WIn_sBz6IUYq4E62s99j7CXRIrp1nDFFkOgPCXIcV5uwjkuSy6Y1kL_fki9hjVWR69Jfv1NsHiZ62kDxyZk35KhRKJ9gS_VkCckZZWXo_tlYKsiaVEjSZBSiWto7YNPKqcoNcVAuMLmSSl1clhzZO0rBRMToqWlMT1Zs9RRw4PVXBNM2mIlHpK-HqAnr4XQNGmx2-frZ7t1h6VhbsnjR-L_VcUp6aURW9ej4ArwMDiuKLx6GuXhWzzgr9zdadvh5LbDMN1n2RwS2uWth1XQV7NrwCZMZdNloQ60p09tg58WEz8JxFcvavBLKvYUxLoWqslFVIpt68Y9djjtgaIVnGZ_97csx2zxcBINYdJ4jX8ITZZqgNVi1mJGJAZbZsIsQn9S8SlQz23HxgapLCbvWHT-3vy-kIXKjlsS4QyKV4n_QaulJR-N7Ja9tTO1c-9KqTr85qmtIqA6r7WTzhxOzT-rJjVBOdlqmeyFtK5L4QI78Vm2z2TefKauHEkjdyl8cWZ7y1EMgl7GnzQuv_23CRkzqqjOih4EBmyN6Zwvw2Wuzm4JsIESE8mDHhst46VnwzKM9PN4w6eD6a4E8BUv2THy0f9xEkIXy1zh4zIZbO0AP1fJNjNVkZw3THd1ZQ5GN5lYQZ5GLqjlDfoqcYWdoSP2ad9ohFjWHC8CJsJQDFVNo7I-MwVwh6VVcAdHzMvKwiH8k-qA7weAHD3ttQOlG8RmYFa_RAuJ2ILb2KvZOfsaTzr090RZkzQ_dBSKHVtoGeLgwFBXSmD2ICRBXo_OxWCZcbUHomO_tAoT0_dsISwBjitmqLOpw9Q8mACuA7RI-Lu5WDpu6QZoTb8kthmBXEEKtG2JrmKIkjiSU0D3bQfehxkzR13MI3ZKIVEkETv_KKe2yO1zO9icQCaY4lppMdPpQkwV69Q6rc-ODVxPrtc9QMqfKtPYd3ZNY5vOSivjr3eLPv6N6CeltCpXFH67xFiKC7nfNeq0fHmaVRIMeJXS86v8v6VP546pkLIFRvmn8sXBSRspCf4ZRQCSCSSrdNP3CNof7i9BP_LvRSEKk8ZszY--FSDq_A-TIMuSM9wHqgeIAgj8_IFp-7zH-q1zjuI8OMEFdu3yiVN3zDFfNFKZH0z-PkMNQvNBY42-CkNNxmWihHgNzII27OVY2HUjSyn31p9Pcf9gaoX1JSfBXqHmDTe50zDT4zRjMUh-PkNt_tf0ouML_cQBOqpUAg-U1hqL8nB-jFB1iP5cdhEm1i22bAfHxRGGC-INm-bSOLv8_8nOizP4M2YyXHWLkIr97GlD3VFl-NB-HeHDD988Cz0yu_EWXhA4I4Ff366gjvm7lLOmHRb2AI-VROzw77KB6_h9MHL-2CHS_ZsZxmlRxooKW_COrLrkM6gZdqCiBTIlihJ9UYCJrd_f4Lk8MFgmfZoUKQ1zW7cKBPW3UoYpU6LKC0w67Vplcprsvda3XfPanvLpeb6OtVoSWVVSsLpWCXcUWg9yDMm9pbaP5_4tMsG83dfOBZDRR8SDOeL93tshPfiZ7_5Geza8vu8tlzbd636gTy4XumIk9n8kkx2qAjm-iY8NxBUuRRvIWdjMIr40NDYT7i-Gj7Ds9qRkQuQks1lNWbDowQXPvwOsRbgQ_d74GHzYGmyuIhIKcOFbetYCQ8xC2vKRKuNwEEQ2JJSjcsf_SGOBhwQWnVQ6m4qtzBbNq_mDi3iWTzqXbtVo2tFRbZ01PwnGS89sYlgWzSeYTlWKBR42-7C6TPCwTpY4d5vs1God8Zm2GHdlI1Udlkj3AvcNFZzb4P8eTQNVA9HiFK_8sCdtEYKc70cf-3I1NMYD5_hpG1apdGGr5BAPcLA1xhpPdHRhHr1cEWzkAtMdwFwbRMcSC3PeBwAMrUB-K3e13cDrmrAJ4tqf9PthZtONrlULpNQfzu-8-rS7tkhXpL1HMwm-U2VNEgSop-B_DKN5rBEhChSUYmXnlVLEiZ4eczuQbd7rPMSkFK55Q6vSlN4uAzQ3z2qJsZvnjwTCGRNNRgVS1sqfJJM2L2-HCKUS-bpiC9GvoG9uqi0grk62K6Umq1S5eUcVCf3GwQvFn6egjs5JtxGsedNViSJGB2zqFZ7MMh46_vQzaxruRbf1_sDujWg_nMRH9NSniWeZ7vTkstSAdVFw4PW1bJMK9tGmuOX-PGXgd9CdksgECYy-MbYfx14Z9ryaJaiCXoUXaNaQsVZdLFY3FJeoG3BYp1Erb6JK77QGOohP800qvYHqKa6V-M6w3-eHnzOVhb_Espyi-ak5SJbF3sCVflW4eCUD8hgCWM51S9BgJ3XhyPmlRmV6FswNObrkIBE8tsOnfzPawIhibV_jlEUNV3G5TkTzaHooyYCfIeo9RnPi2DBuX1CNvdg0phSqWKldA2lILAI3yJCKGx4K7LtyKpqlY2ROz_auo-DQN0Q3G9yg6ov0jB2ynCYZdPNIgeQ2dpyf-LzWRatnyF2V6ZogSW6Jx_RTJRpdC-pcGWfNWngd0JB6PPdeQzty95Xk9BusGNE4ofQPj6Om8rTprMQr8A3hdPShZblPUkORNWOWfeUHacGFfWkhxDFQ3cAQSb1GohxO1NyHXh3NyIXVoqjfNwA0s_cn8CCB2QMVFii4bF1nu5SCNxkaaAmsRpfAwqRf8cAqlBlhd0Nlolo-XuMaGe25Ek-odvYcKYxVRKEPhxmQyjUG7x97q1S1UE8UHH7SNNlhCaX5GuR7gyXDWjCDqN6pTCd8uJ7hcGRyN9sEPvlbUpMIzitdVu3bg4juiUc9NBLG11PmOPBqIcQLdGnxTK2UTz09YSK-hw-fCk6Yb8-hgmUpuuArBiFzMMFtQ6noJP_8o7mwTqSUtDX5acn0kqabKy-96AhK48noh47m40OWnI8Y3eEroLpqkzNHK5l1L2mC-qzqYT9styrW-t4qK6QIU6DIiGCl_geIdLE1hjVr-yrho4CIpqdvz2gBeZ5yH4NCgZXkCLjhrnCBOx0QkTwrQCXJrMV41Y0BCqVB5zdATVOc9cEe0nnHjhrZhnCffO2yvVb-hN-uWQrw_oVdDOl3imaGlmcNt7qOaN2u4ZHa0apAkxwKarauAod7RgQioqUBljSlfNiXZjc7NuLthZOfoDiV3bSdlVFKqAMiZt_zaq-UWPeY1thL99ndxhKmZ0O45nSgxNiSk-RICczFeguwpAvNihJBcQNQ4EDncfR4LNugYAAcOjxRKQ3Fc6uzyTyuA-b8ip1FrPkJvuGO-bOO73CvbFG9_P6twELGMR5HKURJ4F8tyiIKNLM618SO72sdRhkNusl39YbUUMFL0QR472Awf1Gt7TVN68ZDn2C2H3du1_gk1TcHVN4M-vc8deX21oxAgQ-_ouiL-pL45ORbKaNgJwNwyueVOdrFAHvuEtHAs3gZY37ixp5n6GRiuE_xGHBkZjda1WdoiSajnF21QzWZaSA3oOCP1lOTfYIpvGOZZSCVgdHPWGnKeXYckTjMATgxPQH9PxCEQxRe8GAxtufT1ZKa5UEjcJ7S22U7Ur9FIftUm4H8zQUjjIm-KS5zHo4SutkpoFpSNgkwV3t-h_ERocXVPZrbFAoyCoMXQRJ-M839Zg70TnalDEdfWOMupXwfn5AVhe7jv1xL8IdDs2FqRUY5G1kt1LT9LBgbecEdwjqMxUKw5IeAf4SGKrn6-JLW-TPOEhhEyodtOSCLWj-pVoURF_Zl2H4x3tsouWD3v8jV4NSxnhp0CsF8ORybfQzlUiMleU2RQ346_5yMCVjrycs-Oyn8GkStSOAy-hrkbuReaF1LEk1U3HHPxQVnkPd8wN4U9ULknDMMdYZin7QdGenQmtGWhXtXkBe11q3p6i7EbUj9pkIEDCGYU3aqBzc0psdxUnNyvOLF7hNbi4PZ4Q4S-rbPS1dVvfQhopsb82kAuqsfWxDv6MFUIISIFKjVkhS30-Sr8aRJfdOH_gaLh2TCZBasqZjBwPSVbkz2CgrFvNw2eV1PS3zbEQk8e1C0yEMF50pnDxXMHyGXU8CHC-79oYIMXxrPPZ1O0fA3E6wpfHgXuQoVGEYdnXa8mo4G1agjSqD5cZH_JRbhhA7wD0_cKRTcLM0b5Wkah9uaWUNg4Ry1bVFSGnug5SlanRGESiD4iKwproH07ApA2oR2gZSo2xkORSfAhxeKLfXjb5Q6_YMMJFTBKcsrh2SkKCLEy1Dg5bATehFuLkK2agZhUOHq7X9Oque7bPo3D2oUnyupbJ_wflahNbuxpWAAq42mUKhbcWIE8h2ZdQovvIjoFb68WlHt19CXlmWYcHVgwmk2nROCGQ8irAlQYZAkyWLkx6sYXHNsPQUeX0kc4O0e0UphzK4rsB--vTIjrNkgNfW0mqF-7I2WZJwq8i0t2UBPHfQAmXMgAmngS5Q2rvpy-IlJJNcqkdji2uq_DOhVQaNEOqiPfTFuQGYcGkV3fSaawGG3lSqKHgS5iMEo96z1VV8FhT4JWKGbuSiJAuj5PpB6ThFazVTDptXGqHqWcU-JXRKkpfoHutIqqrSLLSxI7DXbsClqBskzjmX2arCn-XeMk-CVSHuQ7U9n767NTEEqYWBH7FJ2hBqXsXVHt7EfaXMiNmyDhmNTa9e_kc1tmtdJ30OeRtuk9v30FnUn2eZ0oHCfNbDyAEQSwklfJpO4Zs9dcvS2-Uyf2UvzShlTrWHALj5aQn5GrLAJt9W_lGuBAziYx3_TFOlwFJWpXoHNwplSkzmoYe3PHfkJTbhYF59t_bwGH6nPG_W-alCXMC5CKXnsfUp0DyaUIhIdPHC_wV8c7nb-syWjoXVidOzO_KvHoO6Pjh2AVig-k2ny9AE1CI5c7GZNiKsPwnfhM6QsC9Meh-WzREscsMqPeYBGcRv_2uhUGcGm5Lbo3O24-LW1cHkYoG9SlinXAB-BRcxjPCcMOFjqMd3faQUdSATpdDq5YnGADIjiolREvfpBfe-6mcJ71JkghNCNvQCfx5_wNtINNw9RAnOTcMP1y2vRsinr87ZwIsO3jMlgvYxUV63rgZxkDL_fGbGIejeFbl0CZU9cRvyDN5OvNHTOA2V0U9Xu1QSg9Wmm887OAWBlkkJW-5_41GWCvUXNhvK_jgGb4qra-vNfDMkGy8JywFzf6k-nnDBYnkOmzd0VMMDzFx3MgWbsvuNAP8w88tj3HEdkLpmySzeI-rHHzC3AAXT4Jos6Qz2ixAdAWBW5Jj3qRmm0gp8fk7ns2D5U25HbCqAzSbXY1a5Wt0MsabzSpdAx-MyWSVbcMllmfXeqPknyVsCj5xv9w9gLQfYp-B1eEBT2LpmtNpS6s-BGGFOalFp3qjB09QwXD3EE0u31UJ-PxxPmx5SVA1TwWikZYfgvr5xWvBOft43rOnSjAuse3kRxh11wJbcUrDuAyCHjaecZQD_YFErrI90QUA26bYAu4z5cr-opWvXyQJI0CWrG_g5b6XSVKEFESM1aRn1uLEj_3ibnwUoM4ZxvXUQnVa9z5Ps-GcFTdmH9rZGeMNTbvf7FWD_M7YpzQyTsgxUQk8hNuWtnWYGK4JB3gz9-wp_j8X5SsnG1nPgqtqrnaEqo-080YBpdkqQsdGfW-GF4mdweCj6U7LAxpvQak88I9Rtrpjf4Hta4YhRkbMaeAgjGmv8eQtnQek2sXdDmvgA3No6QC4IhbpIYg_LRFjCZLGtm4uLlyBXXmJZ326ITqHMpwZpx9h6kSD9XS5SAHGMPeRjzkZef0PmGXC1OBBxYaRzwoRnh816B2IBRs9EjP_XJ_Nz50gjXXDL43MHx3DWEBfvJoLLr1VjiLZmbfldSri2UK1U3cJdWDVSBaNW5oguC9XIOQjXQwiWrI0trrMtTkzLI1UXNfOhb1pBzOA41zipO95IeBfyf7z7If9ehQsAtI45jqKHTSOXq18ns6kgegINvpD_F5lQEJyd4dEr_HsQd4Gxg4HRNx3W0D_XRnC7j40a8wQ8sTXwjMUbiRPqmrfrkduYlm_ji_BnzHmHKUQgx0Vcmb_RIMFx6jRoLiUzyBEPI4ty3jhTo6YMgtFtd1nbuc4f6HGTapYJRucQQyGKLZezZYbIM7UP7iNyEbbeFA8XrgGnrt8CDnFFFoJV1pDtxIDkDONs-aHoyNXlq4vpdf5BxIzlLL9FR8qo1FehOhC8yA8hc9pxO_vzQGgaKmIIKZn8XeFpsUca8kBhgs1HO1yldxfd81GMt_IGF28PH99v0tUXRdlmOpDYOooO9lHLPub6QzfmPBEEzu0LDv6lws8vMwpfUOaU1XIQhk4nxuI0k68du2Rz50zcXNFd1JMICu25OhAzmL_td2WmrkTyJQVdGt3gCbl24lIIxYQwKD5eww6aY4z_V85rUbXKcpAMQS_jL9jMvN8m3TZyOE1mwLBkKe95YfQFuaSP-vqkiB5CplnjyV7rBNTRZ1ZplbLON93KX3EzDO5wyBF6BVun2hHc2cSCr1wUmKttnx4qFMAT70fCxJMVt0Pt8lLUMcf8aG7JbVs8g9vF07eATPXctdAabBV0BXgpZHbcfrb2AEPV3deJqydN2dWqAnGB1akr-K2ULHl06FpyOOCgCbczcO6alOxtCNJDB-vzFMtoGL8O8sljvAuK_M8Kus9rYKRPBa6nwfF8X6V8YQifHzfhI8Xdn9bvfO9KKR1vj8CrKg-Y4lPbpqfbYWIevWSJ1CL5mAjMNXYqtJcv2hO_HouOvXBLPQHlgwp-A-tYFckawPOz-NH3q92p1Voed_Ag41XkG4B48qBkr2GsNJC8BwF8vRkxWdG-QwcH5bf1RUBsVozpBi4pLXpv1SWUcRNc9ioFxBzaVeFJk8eonf1iNGjvUQ2Sr2CT5AELoQTt1G_fuwlcS5KCk9PGYr9mpGns93GChHLVO6MJI0RFtPmqsvE_78hDiC3DsPyH8N7LEBO6Jh-lXzQD8fXJ8ladqJnwSAeBaUITlTrDYpuDyRhbdT6iFOD1W2QE3tW-tJ1-6tGXUuQttCOyvyMmABS9Wd1xc_75gWd47jGBF2ydOfj18s3yjEHukoHBq6KIAhH9nZZ9SBLhP9f8NNSN0YSdXFa23EG64YVz6YeqqeF8b3OlvMmnMKPO-gHp4NSFJK4x67qa9ESkrRftgCzRcQrNQ8atQtTcve1Gb3O8Y14uqcDw3MXaD7s3T3XJQb9ob8iMCjpg6RrZPQaj-Tecs5SmTTEQCgKJkr4JmNbkD0zdkQnF4j_0kW3sTEqEfo2gUNw4aSrO8qdJZYCzdTx2-ijhfxpXR9Eyg3nbS1u7bUU20dNnLd0WsQ-J-m6PkisCEHF-KDzHx12yOHMPxw2QOGnB8Kc162Cwo5lXk2cpdCeo7JlfBtIEt064LqNh6FU03FVxeEtUAoxEi7AQ_FsnycA_VBKrIkPEbgstGlUvenaQgA0S16bvcojh9UwtoO1s0EdqGyd-pgZZKXXQ5JGByokFhNozSSNCeusLzD55Dt1skAvJgLZ0krK0JMQ4qzHS2FBIaWOgKwEJUO6y6Zn5latJ7aiHebNSpJXLRK7VOOrXkLrzTMGvgcFdriS76yQC84O3TvnYGXqXvMAP3FyLk5sSLVS7TMHFcD3LQEGWa1m26kc51yhjC3Cjy3-1eCA4EdCz7SZD-ybqiDJreFweP042QX0RRVuS9vCYNn2XX2W1NjXypt_1_LMxwnlw7K3Ulq_2ZnXI9XlcpyzBjjUjNI7eqesytuEhQVX4cN4RBEcFbQmGJmj5hPVGySKrHX5ivlyaRwbcz7Nbzdnst8MdBbxVwhmT25gf5TIwXGtMqISD-51nDjrrILk1iIABCYHuLEZArbZ1CLuKCWndBsGGV0WgE_xG4yepjn9dc-3kiHI2Ou6gn9kk3mYUrx2fnX5PbY9cr7NEud8Eg_SIa3l4VIzG1ooHxGEwxjYm7nRU6UL3QPkGUgKHEq8u_XWK4W8zB5GXcPkt-jT2Os1gFTXEpU3oyfWJc5edv5V6LpgG6mbLUPDRiRfW_c2MTNblGL_SgoMU7ZIAhnV_9aE4ABTIyVHSh-Z__vNstYz4POsHh1SUlll38QnpKpGhSm0afkAd4sYQ4P0tXT_qyEknvnJAD1gQu9wqB1hJh8k5ir0eSBTGX1BIphUVLzS2iouKSDwx086HtmdeOZWyVJDfWHxw2Wrp-v5c__GXdwH43g6bn4Sv2zpIoCGl-eU-XyPcr7Pe32VUml9X6gNLrIX1xjUc4W3GiHV7bTOlOazi23XN3nfa961vl5gGiRo-I7DwR_6w9GIx4uvG0MRDmUEwiJCoj0uoPR-N4UQJkbyXK9aLTsdiE-Eib5pfPqU0iOnS84joP5VkfJJS85EgrcCDBk3qByl3Br8YgINM1P6r7n877WWfwvRfb98T_xz7qYjLThZmK1EeZrbztsNabZ8CxEJPzl1KvBvOgEmo-nwaDNbmf-EK8autMaPlr002lLcF3lgnmAgRY_nxaa1B05c-8FX2g8zDU-ON9zflYA0oKvo2bib0LoSkWTrUA8JIg0rMxUsAC0vN462hQpaU5yL4EmxN88nHh-4CnHq-heFyCVHE28emUR88sWex9IAylVy4g4NdIJ2-oxZwjXXSDq7UB_wAa-jtb4CKaqbEfqhdyVVJh92LSEQquz9SUMeITh1o-N9giqXUlxilI-NNJy8kFwhENy44qOdsB47-sI3KDiu0JAJRFalrkJUVFmYUG5nMDoiLYZncVBtc93Qwvl-d81xXkVurepC2BmjG8a7NtQPqZXuXicntCE0kkF6UwOtnNNKxmd8lVK5WeqlJFvRqrFxFqnmKoLJOnWljdjbFZpMJIbsSLaXwrGfm1XkbK9hT_0zJ9y_43yI7K9ViIwY5tLgimONch0l6bKCYdy47aGbvRJGdSjYfT78Of9Ov1N1JuE6KZZe3YBUEwXMr3MLWdQVZvaT-eku4WInxVOQqzZ9mBkqE2P3QoHWmxIkrdNuYGitQfqlQ_-geXrgO8stbxTQBrfa6kZVuVWuiPyBKxRuNe_30ZpuS896wTs2nrR7PM2znXE9hpYDeJfKaYHnDAHLU46sDH-gof9fu7hXy8NxNDXW_QHT7BBqBy7fZy7YpwvlGWWKnJYt7dCLljBSLXWpw7DkTVmpRGOp0EpEa2OzN8pB4Yz_PqWMUAxMsDJ7AoM0bxQ8-Na6ExcpIewkaL_hP0uPV02VU2V8FpQjyPc6M8-mq5sz1_20TzaodX45-uLc8qrvtLp5M645cha_wTdQsvk1zbTRnFmXi4d6kBXDetZ-57-cpBDD01DDT2Nr8HXrUpL67uHV40aLYdjJ1StHDktQgx9jk-6dgzOlj3zw_AtH13mkIUNPhp3eqrCy8hJikgcitVA2FWmPhp2SrasAkFShPYSYlF64ufcYFVBaHblo1LxiKQ2n5HoFOCW3F-5TJXe12Rt8uAT9DaX9klNoU3LTeknHTKbeIUu12ezFvmWj6fzUK8LErVauW6mQo_c_KgqP1n62JRjRneacd1yCSqnY0hLhj1sTkpIWA5tH11TKSfLRVhu7T0BStL7mH9k5Q6jN-n210Z1KlCfzr6vf6ncS7RFrBHQER_lHT5GrrBk19GZ6Ib4jFc1b3b5xLEppF8mIbKnxNRCqJpWDwIvNJKWf0iQRA6PFQC0_uAbLCgJhJGknGBGYW9Hn4mY-rye3zEwx5cU5nw_wZxejTekeWT1Z4_vcSuYFACsYUvc9U9BotizTpQwf3m7bt-QjN7Rlap51Tg1FbwqS0T91MWpT9RrIxsjUTqh0GvgawWd8FPNEJ3QTjXl1XmVTKaV7poXYC56viEGEUoEGBzNrLklDbJSkzl4vqGfKYH7uaBB9qPs4Hm98-WjC-8yaHrMSnI4p-CILubpIJHfOzNEIEkJJlf_xKWuhWP96YDJJnc9rJnXGEdfRsCUgVtvuGOruspZzddzg7WXMiaXinWZUUex3XmGqItdAhnaKfab63hcxOPpkTuQCOe12uTMMnVhB3huv-uLtE1Jahw8TXkv_J1TdreWPQgF3aLZdeVZntKKVc-rI3Av_XkCAuxrI0cHysik_14XOCdXbuXxis6QyrMu_wyUP6vLf4Oq01hRxkBDzMul4C0TDsY8JyEmuPzgfl-Ii8oflmfdkDExKKYjRkqMTg4uSnVpMme3rNHO5tzTn_XlVugc1P5NQua4vsE2iESSJ_0T3EiF1FVuK2iJsySma1saZzpf4XpRAAETd_mwn3suwHEszb2nmKaSqCdm-pWD0hK5z_k6SE4avlaeP8zMn1GVLMZC4-fYwMQM5Dcxqgz-J5NC55OphWUGmhOWKIBhP4_pziiUibYTA2L-lmypawcco4PgnGjHdaWgFOktizYY8LZRjXu1RsbAWs").split(__xT("z_F")).map((e) => {
    let [t, n, r, i] = e.split(__xT("skF"));
    return {
        icon: t,
        label: n,
        terms: r.split(__xT("FkF")),
        key: i || t
    };
}), c = Object.freeze([
    {
        id: __xT("oZ0_jTf0c3KcWjrG"),
        label: __xT("NH_MWSK0mpj"),
        tags: [__xT("_8w4e0"), __xT("_r5ARSK0mpj")],
        layouts: [
            __xT("JZ0NjTP0X3KtWjdG"),
            __xT("Zf-agmrIJw8C08"),
            __xT("CQ-WgLxIYM8i08")
        ],
        layoutLabels: {
            inland: __xT("6m2idKxVmcrxx9Rbi-JqIHkF"),
            river: __xT("NYRLq3LPzpW"),
            coast: __xT("Y11wgHM0FPsxxGEAujweSzkF")
        }
    },
    {
        id: __xT("o0_bBGrqWXZeWDtL3NXsE_jGqB7iX0"),
        label: __xT("NH_MWzLnzpW"),
        tags: [
            __xT("_8w4e0"),
            __xT("o6-l08"),
            __xT("R623PVrqjpF")
        ],
        layouts: [
            __xT("ZP-2gLxIyw8f08"),
            __xT("Zf-agmrIJw8C08"),
            __xT("wP-agLdIbL8808"),
            __xT("CQ-WgLxIYM8i08")
        ],
        layoutLabels: {
            plain: __xT("6m2idmqYRf0xxD4ZB-6xjvqo"),
            river: __xT("uw3Ry6qYRf0xxvIfuxMeSzkF"),
            hills: __xT("AwTLGzLnzpW"),
            coast: __xT("ECi-ymqYRf0xx_47i-beSzkF")
        }
    },
    {
        id: __xT("pllA-oesy1K6sEc1AvQZNr"),
        label: __xT("BL_vQQK0wkr"),
        tags: [
            __xT("W-Ezm0"),
            __xT("r7PGu0"),
            __xT("uUwlMr"),
            __xT("_r5ARSK0wkr")
        ],
        layouts: [
            __xT("JZ0NjTP0X3KtWjdG"),
            __xT("Zf-agmrIJw8C08"),
            __xT("pVl4-JmsTmK6sEK1PXQZNr"),
            __xT("CQ-WgLxIYM8i08")
        ],
        layoutLabels: {
            inland: __xT("6m2idu_kKCdxxZZNoBA7mTjX"),
            river: __xT("-7vTupdsOYjxxDfs8vv7maWg"),
            mountain: __xT("AwVraPK0wkr"),
            coast: __xT("-7Q1E8qmKCdxxUQxvcLeSSBy")
        }
    },
    {
        id: __xT("rsBEGqt_LEEawDG8uID"),
        label: __xT("nMFYcswu-UwuquU3fQcpW1EqHY_Bm_6_9nOj294AcOPc9xjWyNUD7nfP"),
        tags: [
            __xT("W-Ezm0"),
            __xT("r7PGu0"),
            __xT("hXqlzY"),
            __xT("kUH6br"),
            __xT("WzVrarLzmJV")
        ],
        layouts: [
            __xT("pVl4-JmsTmK6sEK1PXQZNr"),
            __xT("yR0_jpZ0c3KXWfdG"),
            __xT("qIaA2hrKCY5p9SUxAL8Ec3K1OwSQCLO4"),
            __xT("CQ-WgLxIYM8i08"),
            __xT("AyZXkimiq1o"),
            __xT("Np-tPVTsI9QuYDWlnApcqom2"),
            __xT("yh0CjpC0c3KcWfdG")
        ],
        layoutLabels: {
            mountain: __xT("r7JzjE_0Po1irkT5Hpylh0"),
            forest: __xT("fryK6TknuKW"),
            [__xT("qIaA2hrKCY5p9SUxAL8Ec3K1OwSQCLO4")]: __xT("wYdraAMkBgl"),
            coast: __xT("rNFVnC3dsYxuqZHXk-V"),
            snow: __xT("FOms5P1JyvluqZSjO-d"),
            grassland: __xT("AMaB-PDKz2Y"),
            desert: __xT("6a9YrWLkyiD")
        }
    },
    {
        id: __xT("Mh0ZjTP0X3KaWjjG"),
        label: __xT("Q6M_J0"),
        tags: [__xT("Q6MSm0"), __xT("Q6M_J0")],
        layouts: [
            __xT("CS-cgLGIow8B08"),
            __xT("_p-XPRysIdQ5YZxlnAptqom2"),
            __xT("psBMGvw_l5EawZY8dgD")
        ],
        layoutLabels: {
            axial: __xT("SUPV92wjyNx"),
            courtyard: __xT("_XysjWBb6YDxxGPUyjFZdGpS"),
            honmaru: __xT("lmjSBKh6W7wL5s3hRvgcdPpnUp_urJsptHecl3_VItszKlTqFuN9bCP7tZ84QJUtdRbhrVvepOak_FTqeWNFI6N2ynRJYO6gegpAdWsLNE4bYYFg0wEoVG62w7GAzzVeCV42zvX0EXe1FEoANM9")
        }
    },
    {
        id: __xT("bJ0ZjT40geKFWfDG"),
        label: __xT("peEJNgwrMFNAXTfZLPDsGfSmUg8YHY"),
        tags: [
            __xT("cHcp00"),
            __xT("a1Y2Br"),
            __xT("Hvope0"),
            __xT("a1zWY0"),
            __xT("X6EsL8")
        ],
        layouts: [
            __xT("RGBMGvq_LOEawDo8dAD"),
            __xT("yJ0ZjpZ0ceKWWjrG"),
            __xT("vtYePux3TtcAUz7nYodRm5DVV_8")
        ],
        layoutLabels: {
            compact: __xT("pf4rJdtYowD3LLffQf9vEGAtJCk4CfTEW4H2Norljyj4DvDQ1OkzASrl"),
            garden: __xT("PxMLUMHhrCg73yRww48ENCDECL_mUhzB7_IZjKU1BEU4rnXQrek2FXvl0bwS00YJnJIxsiJ12JjAg9-o9SW1oH1Itvs"),
            university: __xT("sCVMqrK90J4pMV0lteAqa3sJmsXCvD_8t-GITJ4mB2xpbeCae8BJf7xSX_IuL6XHsoVdeH1dsiHJwXbE")
        }
    },
    {
        id: __xT("MJ0ijTE0P3K2WjxG"),
        label: __xT("1SIXx4UjpyGZDkcNP_OQpcIRdy6ShNME"),
        tags: [
            __xT("L0Ezm0"),
            __xT("kq3BHY"),
            __xT("OagP652eFno")
        ],
        layouts: [__xT("oh0QjTR0c3KsWf8G"), __xT("ATZEkiei_1o")],
        layoutLabels: {
            linear: __xT("Yw8EyLxx4_eirXXKE9WIg0"),
            ring: __xT("Wrrpz59pEXdxxiIlZwTrcCkF")
        }
    },
    {
        id: __xT("CS-2gLGIJw8f08"),
        label: __xT("zUnX38Dq7YvSSxgD"),
        tags: [
            __xT("L0Ezm0"),
            __xT("b1rZj0"),
            __xT("kUH6br")
        ],
        layouts: [__xT("Zf-WgLoIyM8N08"), __xT("TGBaGvb_K5E7wDG8fND")],
        layoutLabels: {
            rocky: __xT("iEXocBaKwGVuqi1wQsW"),
            organic: __xT("lrg8J7tkjrxxxG7syjkTl4Mb")
        }
    }
]), l = (e) => e === __xT("2eZck36iO6o") || c.some((t) => t.id === e);
function u(e) {
    return l(e) ? e : typeof e == __xT("MJ00jpZ0x3KtWjlG") && [
        __xT("bJ0ZjT40geKFWfDG"),
        __xT("cHcp00"),
        __xT("cHxYH8"),
        __xT("a1Y2Br"),
        __xT("MJ0ijTS0SyK6WjWG")
    ].includes(e.trim().toLowerCase()) ? __xT("bJ0ZjT40geKFWfDG") : void 0;
}
var d = (e, t = null) => c.some((n) => (!t || n.id === (t === __xT("2eZck36iO6o") ? __xT("pllA-oesy1K6sEc1AvQZNr") : t)) && n.layouts.includes(e));
function f(e, t = null) {
    if (d(e, t))
        return e;
    if (typeof e != __xT("MJ00jpZ0x3KtWjlG"))
        return;
    let n = e.trim();
    return (n.toLowerCase() === __xT("psBMGvw_l5EawZY8dgD") || [
        __xT("xC01e0"),
        __xT("ZLKvQioHfNV"),
        __xT("ZLKvQ_kdPo9"),
        __xT("YkgdPM1Gt_LKqr")
    ].includes(n)) && d(__xT("psBMGvw_l5EawZY8dgD"), t) ? __xT("psBMGvw_l5EawZY8dgD") : Object.entries({
        compact: [
            __xT("RGBMGvq_LOEawDo8dAD"),
            __xT("cztH-LkcEis"),
            __xT("cztH-LkcjpF")
        ],
        garden: [
            __xT("yJ0ZjpZ0ceKWWjrG"),
            __xT("fwuK6tkcEis"),
            __xT("fwuK6tkcjpF"),
            __xT("1FySaSZQVZzODr")
        ],
        university: [
            __xT("vtYePux3TtcAUz7nYodRm5DVV_8"),
            __xT("5Hs9awtu_p9"),
            __xT("8mExO60OctAs1lPI")
        ]
    }).find(([e, r]) => d(e, t) && r.includes(n.toLowerCase()))?.[0];
}
var p = new Set(e);
function m(e) {
    if (!Array.isArray(e))
        return;
    let n = new Map();
    for (let r of e) {
        if (!r || typeof r.label != __xT("MJ00jpZ0x3KtWjlG") || !r.label.trim())
            continue;
        let e = r.label.trim(), i = t(r.icon), a = p.has(i) ? i : __xT("xZ0ZjpQ01eKVWjrG");
        n.set(JSON.stringify([a, e]), {
            icon: a,
            label: e
        });
    }
    return [...n.values()];
}
var h = () => ({
    names: e,
    keywords: s.map(({ icon: e, label: t, terms: n }) => ({
        icon: e,
        label: t,
        terms: n
    }))
}), g = __xR("n1Zw0atliV18Rlr-VnzZ4YqPGc8Vqq3h2jbGPX0D", "u"), _ = Object.freeze({
    QQJ_TIME_CALENDAR_CHANGED: __xT("YGglJhlLN6m6aMeB2H1tLT0yORY0BlErXHqmc1fgH89JG892NvrmdfuwNAgUG__axPtHRr97TkorfY"),
    QQJ_DISABLED: __xT("w6tUEq-UmQ7YVSCOBB7xg6N_"),
    QQJ_CONFIG: __xT("6zyxByzcfSKnihKMpVXRl4qA-Du4GyAWCkEeMFzyn0TqNHxtyLq1w4eo9j3TwYt-xPHsbr"),
    QQJ_PRESET_INVALID: __xT("RepEAFZA3lF6_XDT2DMT6uWREJGQ3XNdug0"),
    QQJ_TIMEOUT: __xT("vdGpKVTOkwkahCfoCGj1y5GRBv7D4RwkAcGJR6TFP7M7q6ZOmBOWQnmWrCG"),
    QQJ_AUTH: __xT("NkzvHEt-pbVPqEYPHZA8FqSTW-16t1tH9FcxKA5N6-3dvXTdU2IKejqabFQbx8"),
    QQJ_NOT_FOUND: __xT("uizynu_YslSSqFh0QstJB_BbxVNrb60v4zrWimnSF_yWM7T4"),
    QQJ_RATE_LIMIT: __xT("7ZQl_mesNxP2zsEwKC-EvnmG__pTH9B0LpXFMBN3dvbYUY"),
    QQJ_SERVER: __xT("7ZQl_mesNxaCI6JP3BIHD1f_h5pTH9B0LpXFMBN3dvbYUY"),
    QQJ_UPSTREAM: __xT("7ZQl_mesNxP2zsEwgxJUa1bk5WpURILlbZjYJT5UeXbYUY"),
    QQJ_NETWORK: __xT("THpM8KhcfUz4qcH0ls6YYV6LzN3hoqDaJztViFcLuEZEEHT4"),
    QQJ_REQUEST_FORMAT: __xT("vdGpKVTOkwkahCfo07yoydyFHMG0VdboSQqp4T1hXj5WTSuhxSb68BJTrCG"),
    QQJ_HTTP_RESPONSE_JSON: __xT("z8p9BSJYW1cl8A_T8QlPgAd-5acaOfchckFftbNjqfd"),
    QQJ_STREAM_EVENT_JSON: __xT("z3UK9hVVhbem3jwy8QlPgAd-5acaOfchckFftbNjqfd"),
    QQJ_COMPLETION_JSON: __xT("VwK-7qBk-2A0T6gint-fNF47kwJFPgjsq8TQxIKNPVQ26qTQzMV"),
    QQJ_OUTPUT_TRUNCATED: __xT("nR_tFz3OhTFvBR9lex4TNVzHgW8"),
    QQJ_TRANSPORT_BUDGET: __xT("gQrpE0ciq6RmSG4rV-ckMgUFG0uXiBAJAFoIOVrlKKd5Oqo2mJfmvk66"),
    BACKEND_TIMEOUT: __xT("zIk5iG3qzCzwKM4L5weuYRGUxix8HEbCHJz-BnxV"),
    BACKEND_NETWORK: __xT("zIk5iG3qzCzgeSJjVvZQIRGUxix8HEbCHJz-BnxV"),
    QQJ_EMPTY: __xT("ZDXlZw1WOmPYegOEwXS8oW6wT4jCrT8uHJz-BnxV"),
    V3_RECALL_MEMORY_PREPARATION_TIMEOUT: __xT("kRpZ_XNqkk1lIamGs-kq-hTCcOok10"),
    V3_RECALL_SOURCE_UNAVAILABLE: __xT("7JUSNvcAjHqmEe4EL1ADQ_wnYe_i6i6Xug0"),
    V3_MEMORY_FOUNDATION_NOT_READY: __xT("vpKrvuy701XX1h5dVvmUyZGUxix8HEbCHJz-BnxV"),
    V3_MEMORY_LOAD_FAILED: __xT("zIk5ivy701SqKgExVvZQIRGUxix8HEbCHJz-BnxV"),
    V3_MEMORY_PERSIST_FAILED: __xT("Od0yOKrR8CZLfWT2r_uZTJpDeJk7VbPTug0"),
    V3_MEMORY_PREFIX_CHANGED: __xT("87WVxSi0GtjObH3Q6WACY3k3DjyNV7LOL7MAzBAEZ3w42KnD4tpI73r8DLdjONSTkyl"),
    V3_MEMORY_COMMIT_FAILED: __xT("Od0yOKrR8CZLfWT2r_uZTJpDeJk7VbPTug0"),
    V3_MEMORY_SUMMARY_TOO_LONG: __xT("gLcR3XiEryUfJn-khJzzjjFlUDsBkuiwy9nktYIPTHfRaLy7zMV"),
    V3_MEMORY_EXACT_ANCHORS_LIMIT: __xT("VB4LUdkNhc5c_WONSIKdIJUPoAkbuC4InknfM6UaDxbcvc83yKkRUQPHTreuDvhePCORdLACp9l"),
    V3_MEMORY_EXACT_ANCHOR_INVALID: __xT("aDMmA2WsVnUe32FhXhTYe5F0F-fw2hAEnWbARIowXJ7AjYisOnzi5rbww4epU-wIdQzsbr"),
    V3_MEMORY_EXACT_ANCHOR_STALE: __xT("YY4ICcxpYFkjsyefJ8eO9X7iO_U-BfEXpTMG4m5n56Ia6BCJzMV"),
    V3_MEMORY_EXACT_ANCHOR_CARRIER_LIMIT: __xT("dBbj1xhDxB8n5WQd3qqZtkg7Yglxa7aulN_UliYgL1uCdaDqp2eG88"),
    V3_MEMORY_EXACT_ANCHOR_TEXT_LIMIT: __xT("3vorVVgxuHYj4vwSs9E1FSuOObQUEcyTGFXiK40HcY4qxl1t7AxmeJpeJo4bx8"),
    V3_MEMORY_EXACT_ANCHOR_KNOWLEDGE_INVALID: __xT("ZDE23TDQKVhta-2sIDS0uzKU-BdeWFIiPnaDVrlRNh2qRXT94eDpIX_rtZUNq60ZVuZsbr"),
    V3_MEMORY_EXACT_ANCHOR_KNOWLEDGE_LIMIT: __xT("V7pXFkSCn7rCXjv6vOLgJWGzesjxapwZnZVhT7rIH1fNhWdv2E6G88"),
    V3_MEMORY_REVISION_NOTE_TOO_LONG: __xT("IcmVH00UoCJLLR18_WKiVolM93tXuUtWJIuIY2fYYW_4NBo2eFbBAk66"),
    V3_RECALL_FAILED: __xT("Od0yOlVEzz7LfWT2r_uZTJpDeJk7VbPTug0"),
    V3_CSE_FAILED: __xT("MTPTGmay_m16za7dVvZQIRGUxix8HEbCHJz-BnxV"),
    V3_EXTRACTOR_SUMMARY_INVALID: __xT("VwK-7Gl9w9zE3JeP10S4CNOrgj5DUHgpFE76RwXE8HUDVHTwzMV"),
    V3_EXTRACTOR_MULTIPLE_RESULTS: __xT("5coyYOY0YrOPMSvi9Ov8GlkRIGn3qoH4zHgMxFUtcC0hyndfyxbjV2Vw6LiPVYNlkyl"),
    V3_EXTRACTOR_LOCAL_SCOPE_INVALID: __xT("vvfLZNyeswQORF-Jyp31HBkiZwT3OshOP0U0wKGccNhRgP3Eak-NKItaxb7bx8"),
    V3_EXTRACTOR_LOCAL_CATALOG_INVALID: __xT("kHnuFzDltdUB4nsinKkldNDfcFBb-Zd5GBXOW_9wvnDQfC4Yw1l1UMWqC1YyMpoi"),
    V3_EXTRACTOR_ENTITY_KEY_INVALID: __xT("6qJHoV7yasBpyvP57nV0gR-fpQTFjD0AgPnWmXDrjtQ55C8baWuG88"),
    V3_EXTRACTOR_ENTITY_TYPE_CONFLICT: __xT("rPfEzSic2gcWT5jogpPgEfj7Xg4GqZ-eGDEaOKi0zmcVg74Yw1l1UMWqC1YyMpoi"),
    V3_EXTRACTOR_ENTITY_AMBIGUOUS: __xT("rxVv_BLrb2nrzGZey7QXxEGRIrOHWPcVirB1hx7Cv0e5rimbIjm1Qt7DrCG"),
    V3_EXTRACTOR_USER_ROLE_CONFLICT: __xT("rPfEzSic2gcWTlBepe5gElspzNSGqZ-eMRK-DdyXBJ-wmwIeLMbz4ud94PAqnKoi")
}), v = (e) => String(e ?? "").replace(__xR("p2SNtFeOkb-yrgsqqWKnV1oM5etXuwtWs-trBCtkp-VoKxfcxGnzxuvU", "g"), __xT("kkF")).replace(__xR("j1JB-CSJ", "g"), __xT("kkF")).trim().slice(0, 500);
function y(e, { fallback: t = "" } = {}) {
    if (e == null || e === "")
        return v(t);
    let n = v(typeof e == __xT("MJ00jpZ0x3KtWjlG") ? e : e?.message), r = v(typeof e == __xT("oJ03jTJ0c3KaWfdG") ? e?.code : "");
    if (r === __xT("J8pOBSEYbmSHhpyFKES3tBZk4FuKOfthg_FftyyjIad"))
        return `${{
            identityBeforeSave: __xT("CSa69Db0swtZXxZo"),
            chatList: __xT("CSa69Db0sw6NxsgD"),
            identitySave: __xT("9CxsNDb0swrTnRPU"),
            identityVerify: __xT("CSaAOlb0swrTnRPU"),
            metadataSave: __xT("9CxsNDb0swtqcc70")
        }[e.hostStep] || __xT("vrhMNob0swrTnRPU")}${__xT("y7M5CBXkMaMdN2eoj4RMm9X34kPaUQG_0EnNpB3sgD05VjRVsHG1rw52YYgOqnzfQCirf0e6p9l")}`;
    if (r === __xT("qnYSHFk-cKpeSHmTv8Bx_IvOmpG2EFuTHFc1K4SN2Bixv1MG5P75wxa5y7l7Y8"))
        return n || __xT("wlby3vePnzmeg3JY5weuYRGUxix8HEbCHJz-BnxV");
    if (r.startsWith(__xT("qnYSHFk-xppjSHmTvYBp_IAOmpGpEE3T0WcoK4fN2Bi4v1-GIf7lwxa5bClAY8")) && _[r] && g.test(n))
        return n;
    if (r === __xT("f6Zu0Pkl5VM7RL9-EnYp4ziP8cC5qGUh7GbWPc9D") || __xR("bSpJjdt9QKoev64BmusLrpGt4i81j8gU2sGWBP7r9EwjCbJer-GbCvozS-Kbn_762cFPKJfVZInkp20IYeHhZSk_", "u").test(n))
        return _.BACKEND_NETWORK;
    if (r === __xT("f6Zu0Pkl5VM7RL9-EnYp4YcPwcC8qQNh7Gb-PXVD") || __xR("TRGx_hvsGGPpzR4s44UAviRqDjqIAHLQIrDelky9GvslKr", "u").test(n))
        return _.BACKEND_TIMEOUT;
    if (r === __xT("3Ial2eVKN85C9XgxYw8DcDL1CMSsCHC4")) {
        let t = Number(e?.httpStatus ?? e?.status);
        return t === 409 ? __xT("zIk5iUJBuHf319z5lfRo3IzTjNNPe5bCHJz-BnxV") : Number.isSafeInteger(t) && t >= 400 && t <= 599 ? `${__xT("BW_gqO4f48PQ_4zM26JMqXAnH1LnzAANsRnWer")}${t}${__xT("JdrdOr")}` : __xT("zIk5iG3qzCzwKM4LVvZQIRGUxix8HEbCHJz-BnxV");
    }
    if (_[r])
        return _[r];
    let i = v(typeof e == __xT("oJ03jTJ0c3KaWfdG") ? e?.name : "");
    if (i === __xT("wtYIPuV3ptckU1SnYVdXmdFVT28") || __xR("jA7P53SqcMIXSn2Y9NOJoermiR5Ve6mjwvmU0B8w4v3d1qkla5TCUrSJft6cUCMwR91pmZTX_WbZf2m_kfEKJGTzbr8PCQKKAYWhSOBI3-7qblzYY6Q3TGx3AZjhcp7WbuaQqWPTiw3F-NPvNNc3zavalgryI66Prpr", "iu").test(n))
        return __xT("Gw8WqqDQwtdhMN8s");
    if (i === __xT("wAas2lGKCY5k9S3xxw8uci219wSiCLO4") || __xR("qR19V3a59vKWgWZdHmY8ARzU2sylxF1dlY0_I-ZHPfHp9_k7VVUKIdfjKVsX4J9p", "iu").test(n))
        return __xT("UWbNDUTUjd0FiPhdvQi3sCefbpjk10");
    let a = Number(typeof e == __xT("oJ03jTJ0c3KaWfdG") ? e?.httpStatus ?? e?.status : 0);
    return a === 401 ? __xT("p81yRwK0gnjZ9NNw0m97y2JiBwHEpSccku25gKkNEOHYEdLDPOBklwoSrCG") : a === 403 ? __xT("5b4mDnP5T7xhXKhdzSFonMXe1EHHj7qM6N2Ad_xV") : a === 404 ? __xT("rgEf_7T1IGloXpZ7XuQ8xhGUxicQhi_67JMD1nxV") : a === 408 || a === 504 ? __xT("UWbNDUTUjd0FiPhdvQi3sCefbpjk10") : a === 409 ? __xT("cT7U8Cfhl6F9PhSRVFa7vQDTco3CVtjnfSpIIr") : a === 429 ? __xT("dFm1ZynRRYLtSXJ9r_uZTJpDeJg7DbPTug0") : a >= 500 ? __xT("y3zCNUGjk1PYj5CFr_uZTJpDeJg7DbPTug0") : __xR("bSpJjdt9QKyCxOjGhvagM8SF-bCM9YjlgxqSPiWcnsyB17mEmEIuIZNXfE5p4rWSTI3RwzJVLAIJpPEPmw5hZxi_", "iu").test(n) || __xR("mrPyyTTjtoRq_2CwFRH-K3W9_e4y0uFzcpAA3PoqkyqPrzxmucYZZiQnCeR4hCaSO_4ffED-PTEvMw36C_6AXFuHnAJMc1B3Vjhu_vPqjgT6sBr72YVF1_D6fLTVqn92-S2MfHq57rQVFD3KpTQLyzk6b4ysNhBS-rSUPL1HC2ncjuH1sADNhIYgSWiNHGYuMaQlDN3qtDh5umWXAN12P-9aEzFAj078qAwvx1Jme5cSRgC3ZnQuwQ1VHQNDDOcbqDGimr3WJRkZlBOyW3r", "iu").test(n) ? __xT("RjLNxUW3v7tby2gU8pFCenh_P0XqCPU3ROATB8ikacRfKSfcS4ii4k66") : __xR("WnrdZoVTbAma1CXyvERmnDNBhXNinE3jLscJzfZ9PMgYoSIdRk2RO429ldogbKfulC-JvsdULkYl7yxX-vtwHEq7UqyayzWTqEHgu3LS_Mfy40U53rhiHFcN0iyqRiSuVmB9pboHAek1JEqjVcJLWha4XCDa7XQKweRY3-9Yw39hW9JAkq140ew-7ewyA-Gdp8Dcm5vwlYplheKrgELrp8-Hzk5amiB4Smou_jypT0OGjxGSgss7Owao_W2dIG3dJ8ol2J-nO3CSak8Gzf88xPZACrHrUgaMxlO7sxHHxGvZ3_CpJ0rpgE2U", "iu").test(n) ? __xT("zyFA0bNpsUdxONm9g8o0V7n9hN48CAfIdFNZ4hVfzVtMi3R2_gewULixm7BuQcfwLD65nQ_R") : __xR("AQp6jdb9BKyGx9rGlv-YMCHFPiCk9YGlksqsP3dc5sye17gE84IBIZIXBOdX4RFS7NirwY4VKAIVpsEPhwdqZxt_", "iu").test(n) ? __xT("dFm1ZynRRYLtSXJ9r_uZTJpDeJg7DbPTug0") : i === __xT("kr_7BGdqsaZZWZkLjNXAENFGOB7nX0") && __xR("sTZtkimiO6o", "iu").test(n) || __xR("4Pg_AHA4DP8dZEHpwIeL04T8yUmuyONYk2E-Dyi6mP5mVmmcwvpYAhuPK7wtVyk-CgwMG5KzDNwva6fmAYOJt2544VWPMXdxLLHD_O5_p3yRNlmg7qhbBaaX5r5g0TXKMrxMPxMGzqUE9hnaaE2bZCQ3-h3kQDB6c-6980mzgyaLeeVtCd848e3di3zXIDlE2Kt4vf-dMIjX-4fUZ8sF-iQ9HqobFyrMFcyDANwX1FJbnbsy9xUkcofkOfw-dLw-v4OHU8m-AWmcHUnRmslMuiFvqUmbdOqT4CstWuXIq6WLbvembywKTTUr588zwpHdvq5-WbP8EyCc28", "iu").test(n) ? __xT("6qJHo2zR_agLE3X7GNjJFgg7aNhBarBZDJV4ONnuk1gCd-iHlyeG88") : n && g.test(n) ? n : v(t);
}
function b(e, t) {
    if (!e || !t)
        return !1;
    if (e === t)
        return !0;
    let n = typeof e == __xT("MJ00jpZ0x3KtWjlG") ? { message: e } : e, r = typeof t == __xT("MJ00jpZ0x3KtWjlG") ? { message: t } : t;
    return !n.message || n.message !== r.message || n.code && r.code && n.code !== r.code ? !1 : n.runId && n.runId === r.runId && n.floorId && n.floorId === r.floorId ? !n.lastFailedAt || !r.lastFailedAt || n.lastFailedAt === r.lastFailedAt : [
        __xT("Zf-1gL0IXw8K08"),
        __xT("VjBYGvi_l4ESw3G8jAD"),
        __xT("QAaV2hVKZr5U9xexkL8pc3b1QMSECLH4")
    ].every((e) => n[e] === r[e]);
}
var x = (e) => (Array.isArray(e) ? e : []).map((e) => ({
    value: String(e?.value ?? ""),
    label: String(e?.label ?? e?.value ?? "")
}));
function S({ documentRef: e = globalThis.document, options: t = [], value: n = "", ariaLabel: r = __xT("Juqtf0"), onChange: i = null, onSelect: a = null, onFocus: o = null, searchable: s = !1, searchPlaceholder: c = __xT("z0l1VH9KG_D"), showChevron: l = !0 } = {}) {
    if (!e?.createElement)
        throw TypeError(__xT("f4hCdOenDevuB38cJjN7GaM6E-31uDSINknfM6K5jL52xIhlov6NluYuty915FWUiVv9_FI-JS8"));
    let u = x(t), d = e.createElement(__xT("m1JZ-D5J"));
    d.className = `${__xT("PZQR_0IsOs-JwvdcP48vfVxlUGqKXrQnOriNTHkKRyNevY")}${s ? __xT("OEoraf5vyKuOghCYgKsdp1hLkMRP3Y-WLylBphsZsbtIhp0_syfF8XijC-zTdrmmZoV8xYe4lP4KHY") : ""}`;
    let f = e.createElement(__xT("bR0Hjpf0keK6WjrG"));
    f.type = __xT("bR0Hjpf0keK6WjrG"), f.className = __xT("6TFSkfFINlFSVPpekiGygKdbgpDPqK91rvB4aBgSfcWH5esx2xPk6NiuIdih1D5jcwlaHGSQ-wh2ZasX9Iuv0oPqAbNsZ0NC5t0bE7hYM69"), f.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), r), f.setAttribute(__xT("P8amuxzAvlEq_x8TklYClmUavr4G0P-PUO0"), __xT("TsBJGqp_mOEPwDl8nAD")), f.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), __xT("8f-TgLdIYM8e08"));
    let p = e.createElement(__xT("AyZrkigiO6o"));
    p.className = __xT("3kzcHk--VpprSLuT30BG_5yOjKQBEkgT5Wc_KA5NVBiGvotGKQ7PwX65X7l8Y8");
    let m = e.createElement(__xT("AyZrkigiO6o"));
    m.className = __xT("QEqjR6IBjZmmrNBuxfpoB61zhIOgStX38isIpFc_u4PA5y6eQZYDSYzYIeNMSHiPrJl"), m.textContent = __xT("SOF"), m.setAttribute(__xT("b0_ABGDq4XDOWDkLKNXxE_rG_-7iX0"), __xT("2eZ6k3Ai_Uo"));
    let h = e.createElement(__xT("m1JZ-D5J"));
    h.className = __xT("QEqjR6IBjZmmrNBuxfpoB61zhIOgStX38isIpFc_u4PA5y6evZYjSzJYfyNaSHwPpRl"), h.setAttribute(__xT("ATZckiui_Uo"), __xT("TsBJGqp_mOEPwDl8nAD")), h.hidden = !0;
    let g = s ? e.createElement(__xT("m1JZ-D5J")) : null, _ = s ? e.createElement(__xT("wS-4gmFIzw8i08")) : null, v = s ? e.createElement(__xT("bR0Hjpf0keK6WjrG")) : null, y = s ? e.createElement(__xT("-kF")) : null;
    if (s) {
        g.className = __xT("yV0rg5mVnyAzRUuek6wio9HVrlnPH-eaXEi6kGjxZvPo7UxJUyaAO3imEQwbp6KN-1hJZAD3vcPo5B77"), g.hidden = !0;
        let t = e.createElement(__xT("m1JZ-D5J"));
        t.className = __xT("n4hudOvnhev5B3xcTjNkGaq6kciguZSIv2IHM6L5BL5xxBRlMX6Nluju639L5FGUhDqI_YbIgnl"), _.className = __xT("VvPRipV-jPO89EsI8nN1sBnegV5rDcD2Kr-LGPKtS3mvXiTERg48Y9T5llaok8f2c0bG-xfnxwJdm3EIcuzvXYifhpmQ0xUloD9Zx82zvDHqRIfy1AmyG7FS"), _.type = __xT("MJ0CjTO0gTKaWjFG"), _.value = "", _.placeholder = c, _.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), c), v.className = __xT("woCrG7fU8DHt-rLNUFijlV3aNmTYSrfITWq2RNy_ix8Cwp-fcAt2ioC7k0945ZKPKfX_rTIeT5-t_Faql9NgITX2EnRzYQagmApgd65fDP3j314QkTollNhD5pCoWKThy7M9psV3555Dac3gxh8"), v.type = __xT("bR0Hjpf0keK6WjrG"), v.textContent = __xT("yHRYn0"), v.setAttribute(__xT("_tYNPux3twX6UYOnoDdamd8V7n8"), __xT("b8PARYBMIR0")), v.setAttribute(__xT("DP-agmWIbL8e08"), __xT("b8PARYBMIR0")), y.className = __xT("VcOeCm1S7eS_qUAyf2wP_qTgowzNUANv-fNe7Qc1biez7IZRZuHs9vjljH8Man-BXe-s-p9s7iYVCR63hIl0gCEd5ISzvPHfQOD"), y.textContent = __xT("D6JByHMcak0UzqR64bxE3r"), y.setAttribute(__xT("ATZckiui_Uo"), __xT("MJ00jTO0keKFWfDG")), y.hidden = !0, _.addEventListener(__xT("wS-4gmFIzw8i08"), O), v.addEventListener(__xT("CQ-2gLGIoM8d08"), (e) => {
            e?.preventDefault?.(), e?.stopPropagation?.(), _.value = "", O(), _.focus?.({ preventScroll: !0 });
        }), _.addEventListener(__xT("pGBEGqB_eOErwZV8uID"), (e) => {
            if (e.isComposing || e.keyCode === 229 || ![
                __xT("XZ0KjTC0X3KSWjjG"),
                __xT("9S-4gmWIJw8C08"),
                __xT("wK-tPRAsf9QIY3dldIpTqoA2"),
                __xT("PxBaGqt_l4EFwis85AD")
            ].includes(e.key))
                return;
            if (e.preventDefault?.(), e.stopPropagation?.(), e.key === __xT("XZ0KjTC0X3KSWjjG")) {
                A(), f.focus?.({ preventScroll: !0 });
                return;
            }
            let t = E();
            if (e.key === __xT("9S-4gmWIJw8C08")) {
                let e = T[u.findIndex((e) => e.value === b)], n = t.includes(e) ? e : t[0];
                n && M(u[T.indexOf(n)].value, !0);
                return;
            }
            D(e.key === __xT("PxBaGqt_l4EFwis85AD") ? t.at(-1) : t[0]);
        }), t.append(_, v), g.append(t, h, y);
    }
    let b = String(n ?? ""), S = !1, C = !1, w = !1, T = u.map((t) => {
        let n = e.createElement(__xT("bR0Hjpf0keK6WjrG"));
        n.type = __xT("bR0Hjpf0keK6WjrG"), n.className = __xT("5JM3Vwa5uuKWgWOdLUYQArJURxbNxS3de80mIaCHASHp9q27VlUUI57j0VsR4zlp"), n.textContent = t.label, n.setAttribute(__xT("ATZckiui_Uo"), __xT("oJ0ljpf0x3K6WjrG")), n.setAttribute(__xT("7olp-ovsp1KFsEw1aXQLNr"), __xT("xKGkZr")), n.setAttribute(__xT("NMY5PBd3twX6UzznoDdrm58Vt_8"), t.value);
        let r = !1;
        return n.addEventListener(__xT("CQ-2gLGIoM8d08"), (e) => {
            if (e?.stopPropagation?.(), r) {
                r = !1;
                return;
            }
            S || M(t.value, !0);
        }), n.addEventListener(__xT("pGBEGqB_eOErwZV8uID"), (e) => {
            if (e.key === __xT("XZ0KjTC0X3KSWjjG")) {
                e.preventDefault?.(), e.stopPropagation?.(), A(), f.focus?.({ preventScroll: !0 });
                return;
            }
            if (e.key === __xT("9S-4gmWIJw8C08") || e.key === __xT("kkF")) {
                e.preventDefault?.(), e.stopPropagation?.(), r = !0, globalThis.setTimeout?.(() => {
                    r = !1;
                }, 0), M(t.value, !0);
                return;
            }
            if (![
                __xT("wK-tPRAsf9QIY3dldIpTqoA2"),
                __xT("PxBaGqt_l4EFwis85AD"),
                ...s ? [__xT("VeZckiIi_Uo"), __xT("I6JU-ZHJ")] : []
            ].includes(e.key))
                return;
            e.preventDefault?.(), e.stopPropagation?.();
            let i = s ? E() : T, a = i.indexOf(n), o = e.key === __xT("wK-tPRAsf9QIY3dldIpTqoA2") ? 1 : -1, c = e.key === __xT("VeZckiIi_Uo") ? i[0] : e.key === __xT("I6JU-ZHJ") ? i.at(-1) : i[(a + o + i.length) % i.length];
            s ? D(c) : c?.focus?.({ preventScroll: !0 });
        }), h.append(n), n;
    }), E = () => T.filter((e) => !e.hidden && !e.disabled), D = (e) => {
        e?.focus?.({ preventScroll: !0 }), e?.scrollIntoView?.({ block: __xT("TjBEGv-_LEEAwZo8dAD") });
    };
    function O() {
        if (!s)
            return;
        let e = _.value.trim().toLocaleLowerCase().split(__xR("j1JB-CSJ", "u")).filter(Boolean);
        for (let t = 0; t < T.length; t += 1)
            T[t].hidden = !e.every((e) => u[t].label.toLocaleLowerCase().includes(e));
        let t = T.some((e) => !e.hidden);
        y.hidden = t, h.hidden = !C || !t, v.disabled = S || !_.value;
    }
    function k() {
        let e = u.find((e) => e.value === b) ?? u[0] ?? {
            value: "",
            label: __xT("u0Lc-79KG_D")
        };
        u.some((e) => e.value === b) || (b = e.value), p.textContent = e.label;
        for (let e = 0; e < T.length; e += 1) {
            let t = u[e].value === b;
            T[e].className = `${__xT("5JM3Vwa5uuKWgWOdLUYQArJURxbNxS3de80mIaCHASHp9q27VlUUI57j0VsR4zlp")}${t ? __xT("JsBSGvp_mOETwZr8jgD") : ""}`, T[e].setAttribute(__xT("P8amuxzAvlEq_SxTglYulLeaQr490s-PiO0"), String(t)), T[e].disabled = S;
        }
        f.disabled = S, s && (_.disabled = S, O());
    }
    function A() {
        C = !1, h.hidden = !0, g && (g.hidden = !0), d.classList?.remove?.(__xT("PyZrkiAiO6o")), f.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), __xT("8f-TgLdIYM8e08"));
    }
    function j() {
        if (!S) {
            if (C = !0, h.hidden = !1, d.classList?.add?.(__xT("PyZrkiAiO6o")), f.setAttribute(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), __xT("2eZ6k3Ai_Uo")), s) {
                g.hidden = !1, _.value = "", O(), _.focus?.({ preventScroll: !0 });
                return;
            }
            (T[u.findIndex((e) => e.value === b)] ?? T[0])?.focus?.({ preventScroll: !0 });
        }
    }
    function M(e, t = !1) {
        let n = String(e ?? "");
        if (!u.some((e) => e.value === n))
            return !1;
        let r = n !== b;
        if (b = n, k(), A(), t && r && i?.(b), t && a?.(b), t)
            try {
                f.focus?.({ preventScroll: !0 });
            }
            catch {
                f.focus?.();
            }
        return !0;
    }
    function N(e, t) {
        let n = u.findIndex((t) => t.value === String(e ?? ""));
        return n < 0 ? !1 : (u[n].label = String(t ?? ""), T[n].textContent = u[n].label, k(), !0);
    }
    return f.addEventListener(__xT("8f-WgLoIzw8808"), () => o?.()), f.addEventListener(__xT("CQ-2gLGIoM8d08"), (e) => {
        if (e?.stopPropagation?.(), w) {
            w = !1;
            return;
        }
        C ? A() : j();
    }), f.addEventListener(__xT("pGBEGqB_eOErwZV8uID"), (e) => {
        if (e.key === __xT("XZ0KjTC0X3KSWjjG")) {
            e.preventDefault?.(), e.stopPropagation?.(), A();
            return;
        }
        [
            __xT("9S-4gmWIJw8C08"),
            __xT("kkF"),
            __xT("wK-tPRAsf9QIY3dldIpTqoA2"),
            __xT("PxBaGqt_l4EFwis85AD")
        ].includes(e.key) && (e.preventDefault?.(), e.stopPropagation?.(), (e.key === __xT("9S-4gmWIJw8C08") || e.key === __xT("kkF")) && (w = !0, globalThis.setTimeout?.(() => {
            w = !1;
        }, 0)), j());
    }), d.addEventListener(__xT("RDl4-oNsr1KRsEc1AXQBNr"), (e) => {
        if (e.relatedTarget && d.contains(e.relatedTarget))
            return;
        let t = d.getRootNode();
        setTimeout(() => {
            d.contains(t.activeElement) || A();
        }, 0);
    }), d.append(f, g ?? h), f.append(p), l && f.append(m), Object.defineProperty(d, __xT("Df-TgLdIzw8e08"), {
        configurable: !0,
        get: () => b,
        set: (e) => {
            M(e, !1);
        }
    }), Object.defineProperty(d, __xT("Rol--JNsR1KosEM1aXQqNr"), {
        configurable: !0,
        get: () => S,
        set: (e) => {
            S = e === !0, S && A(), k();
        }
    }), k(), Object.freeze({
        node: d,
        trigger: f,
        list: h,
        get value() {
            return b;
        },
        setValue: (e) => M(e, !1),
        setOptionLabel: N,
        setDisabled: (e) => {
            d.disabled = e;
        },
        open: j,
        close: A
    });
}
function C(e, t) {
    let n = t.visualViewport, r = n?.offsetLeft ?? 0, i = n?.offsetTop ?? 0, a = i + (n?.height ?? t.innerHeight), o = r + (n?.width ?? t.innerWidth), s = (e) => e.parentElement ?? e.parentNode?.host ?? e.parentNode;
    for (let n = s(e); n; n = s(n)) {
        if (!n.getBoundingClientRect)
            continue;
        let e = t.getComputedStyle(n);
        if (e.display === __xT("Vll4-oasr6KMsEk1AaQdNr") || !__xR("UkzkHgi-oKpJSmgTZYBK_51OuiGuEkeTIFcvKAfNRcifvY-GhS7-wX65E7lhY8", "u").test(e.overflowY))
            continue;
        let r = n.getBoundingClientRect(), o = r.top + (n.clientTop ?? 0);
        i = Math.max(i, o), a = Math.min(a, o + (n.clientHeight ?? r.height));
    }
    return {
        left: r,
        right: o,
        top: i,
        bottom: a
    };
}
function w(e) {
    let t = new Map(), n = new WeakSet(), r = !1, i = (e) => String(e?.tagName ?? e?.tag ?? "").toLowerCase(), a = (e) => Array.from(e?.children ?? []), o = (e) => {
        let t = a(e), n = t.find((e) => i(e) === __xT("7GB4Gvq_l5EawZY8ngD")), r = t.find((e) => e !== n), o = [], s = (e) => {
            if (i(e) === __xT("bR0Hjpf0keK6WjrG"))
                o.push(e);
            else
                for (let t of a(e))
                    s(t);
        };
        return r && s(r), {
            trigger: n,
            body: r,
            items: o
        };
    }, s = (e) => {
        let { trigger: t, body: n, items: r } = o(e);
        t?.setAttribute?.(__xT("P8amuxzAvlEq_x8TklYClmUavr4G0P-PUO0"), __xT("P3ZJkieiqUo")), t?.setAttribute?.(__xT("P8amuxzAvlEq_xVTSDYUlL3avY4d0s-PiO0"), String(e.open === !0)), n?.setAttribute?.(__xT("ATZckiui_Uo"), __xT("P3ZJkieiqUo"));
        for (let e of r)
            e.setAttribute?.(__xT("ATZckiui_Uo"), __xT("pVlt-oasr1KcsFw1aXQ3Nr")), e.setAttribute?.(__xT("7olp-ovsp1KFsEw1aXQLNr"), __xT("xKGkZr"));
    }, c = (t) => {
        let { body: n } = o(t), r = e?.defaultView;
        if (!n?.style || !t.getBoundingClientRect || !r?.getComputedStyle)
            return;
        for (let e of [
            __xT("e1Jw-DCJ"),
            __xT("bR0_jpf0keK6WjsG"),
            __xT("9K-YPRmslWQ9YDxlIIpEqJm2"),
            __xT("9p-pPVysIdQ_YDWldIpTqby2"),
            __xT("_b-XPRmsm9QDYZYl5Apcqou2")
        ])
            n.style[e] = "";
        let i = t.getBoundingClientRect(), a = n.getBoundingClientRect(), s = Math.max(0, a.top - i.bottom), { top: c, bottom: l } = C(t, r), u = Math.max(0, i.top - c - s), d = Math.max(0, l - i.bottom - s), f = a.height > d && u > d;
        n.style.top = f ? __xT("a3ZRk3aiO1o") : `${i.height + s}${__xT("2iQ1Zr")}`, n.style.bottom = f ? `${i.height + s}${__xT("2iQ1Zr")}` : __xT("a3ZRk3aiO1o"), n.style.maxHeight = `${f ? u : d}${__xT("2iQ1Zr")}`, n.style.boxSizing = __xT("_wYKPB836LcAUz7npDdamdFVVn8"), n.style.overflowY = __xT("a3ZRk3aiO1o");
    }, l = (e) => {
        e.open = !1, n.delete(e), s(e);
    }, u = (e, t, n) => n.includes(e) || !n.length && e.contains?.(t?.target), d = (e) => {
        for (let n of t.keys())
            n !== e && n.open && l(n);
        e.open = !0, s(e), n.has(e) || (c(e), n.add(e));
    }, f = (e) => {
        let n = t.get(e);
        n && (e.removeEventListener?.(__xT("1h0_jTH0cyK7WjjG"), n), l(e), t.delete(e));
    }, p = () => {
        for (let e of t.keys())
            f(e);
    }, m = (e) => {
        let n = typeof e?.composedPath == __xT("RDlM-oasRUK6sEp1svQZNr") ? e.composedPath() : [];
        for (let r of t.keys()) {
            let t = u(r, e, n), i = t && o(r).items.some((t) => n.includes(t) || !n.length && t.contains?.(e?.target));
            r.open && (!t || i) && l(r);
        }
    }, h = (e) => {
        if (e.defaultPrevented || ![
            __xT("XZ0KjTC0X3KSWjjG"),
            __xT("wK-tPRAsf9QIY3dldIpTqoA2"),
            __xT("PxBaGqt_l4EFwis85AD"),
            __xT("VeZckiIi_Uo"),
            __xT("I6JU-ZHJ")
        ].includes(e.key))
            return;
        let n = typeof e?.composedPath == __xT("RDlM-oasRUK6sEp1svQZNr") ? e.composedPath() : [], r = [...t.keys()].find((t) => u(t, e, n));
        if (!r || e.key === __xT("XZ0KjTC0X3KSWjjG") && !r.open)
            return;
        let { trigger: i, items: a } = o(r);
        if (e.key === __xT("XZ0KjTC0X3KSWjjG"))
            l(r), i?.focus?.({ preventScroll: !0 });
        else {
            let t = a.filter((e) => !e.disabled && !e.hidden);
            if (!t.length || !r.open && [__xT("VeZckiIi_Uo"), __xT("I6JU-ZHJ")].includes(e.key))
                return;
            let i = t.findIndex((t) => n.includes(t) || t === e.target), s = e.key === __xT("PxBaGqt_l4EFwis85AD") ? -1 : 1, c = e.key === __xT("VeZckiIi_Uo") ? 0 : e.key === __xT("I6JU-ZHJ") ? t.length - 1 : i < 0 ? s < 0 ? t.length - 1 : 0 : (i + s + t.length) % t.length;
            d(r), t[c]?.focus?.({ preventScroll: !0 });
            let l = o(r).body, u = t[c];
            if (l?.getBoundingClientRect && u?.getBoundingClientRect) {
                let e = l.getBoundingClientRect(), t = u.getBoundingClientRect();
                t.top < e.top ? l.scrollTop -= e.top - t.top : t.bottom > e.bottom && (l.scrollTop += t.bottom - e.bottom);
            }
        }
        e.preventDefault?.(), e.stopPropagation?.();
    };
    return Object.freeze({
        reset: p,
        register(e) {
            if (t.has(e))
                return e;
            let n = () => {
                e.open ? d(e) : l(e);
            };
            return t.set(e, n), e.addEventListener?.(__xT("1h0_jTH0cyK7WjjG"), n), queueMicrotask(() => {
                t.has(e) && s(e);
            }), e;
        },
        unregister: f,
        activate() {
            if (!(r || typeof e?.addEventListener != __xT("RDlM-oasRUK6sEp1svQZNr"))) {
                e.addEventListener(__xT("CQ-2gLGIoM8d08"), m), e.addEventListener(__xT("pGBEGqB_eOErwZV8uID"), h, !0);
                for (let e of t.keys())
                    s(e);
                r = !0;
            }
        },
        deactivate() {
            r && (e.removeEventListener?.(__xT("CQ-2gLGIoM8d08"), m), e.removeEventListener?.(__xT("pGBEGqB_eOErwZV8uID"), h, !0)), r = !1, p();
        }
    });
}
export { o as _, b as a, f as c, d, l as f, a as g, i as h, y as i, u as l, r as m, C as n, c as o, s as p, S as r, m as s, w as t, h as u };
