import { Skull, VenetianMask, Users, Monitor, Gamepad2, Gamepad } from 'lucide-react';

export default function App() {
  return (
    <div className="dark min-h-screen bg-[#f8f5f5] dark:bg-[#221010] text-slate-900 dark:text-white overflow-x-hidden selection:bg-[#aa0909] selection:text-white font-['Noto_Sans_JP']">
      <div className="relative flex h-auto min-h-screen w-full flex-col">
        {/* Header */}
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#492222]/50 bg-[#221010]/95 backdrop-blur-md px-6 py-4 lg:px-10">
          <div className="flex items-center gap-4 text-white">
            <div className="size-6 text-[#aa0909]">
              <Skull className="!text-[24px]"/>
            </div>
            <h2 className="text-white uppercase tracking-wider font-['Space_Grotesk'] text-sm sm:text-base">
              <span className="hidden sm:inline">DEADBYDAYLIGHT</span>
              <span className="sm:hidden">DBD</span>
            </h2>
          </div>
          <div className="hidden lg:flex flex-1 justify-end gap-8 items-center">
            <nav className="flex items-center gap-9">
              <a className="text-white/80 hover:text-white transition-colors" href="#">ゲーム情報</a>
              <a className="text-white/80 hover:text-white transition-colors" href="#">メディア</a>
              <a className="text-white/80 hover:text-white transition-colors" href="#">コミュニティ</a>
              <a className="text-white/80 hover:text-white transition-colors" href="#">ストア</a>
              <a className="text-white/80 hover:text-white transition-colors" href="#">サポート</a>
            </nav>
            <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-[#aa0909] hover:bg-red-700 transition-colors text-white uppercase shadow-[0_0_15px_rgba(170,9,9,0.4)] hover:shadow-[0_0_25px_rgba(170,9,9,0.6)]">
              <span className="truncate">今すぐプレイ</span>
            </button>
          </div>
          <div className="lg:hidden text-white cursor-pointer">
            <span className="material-symbols-outlined">menu</span>
          </div>
        </header>

        {/* Hero Section */}
        <div className="relative w-full h-[85vh] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0"
            style={{
              backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfyqYrIJxzZCadwwg9a2AUtl_gM8i-K-xNhPQdom4cf-NBBcS59r5SdOo-WG73oo3tJMMoxGQ65oDaxSPgOpUF6nnssep7tZoCvuhfdqLgytNZDdgIldD9L8MyxR2jKb3g5_onhFVIZlGec1uCvMcqO9b9JOkYXHhZkOagZH0RxashlV0EcoLd-l9n5P9lmfY_P2NIp4kVPoUnqlbMqk_BhBIGxLjipeJmdvoATIrzAsurVVehMh3_IvdFbny2zVazn76udXv7GR4")`
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#221010] via-[#221010]/60 to-black/40 z-10"></div>
          <div className="relative z-20 flex flex-col gap-6 items-center text-center px-4 max-w-4xl mx-auto mt-20">
            <h1 className="text-white text-4xl sm:text-5xl md:text-7xl drop-shadow-2xl font-['Space_Grotesk'] uppercase tracking-tighter flex flex-col gap-2">
              <span>DEAD<span className="text-[#aa0909]">BY</span>DAYLIGHT</span>
              <span className="text-2xl sm:text-3xl md:text-5xl">死に救済は<span className="text-[#aa0909]">ない</span></span>
            </h1>
            <p className="text-gray-200 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed drop-shadow-md">
              狩る者の興奮と逃げる者の恐怖を体験せよ。
              <span className="hidden sm:inline"><br /></span>
              <span className="sm:hidden"> </span>
              4対1のマルチプレイヤーホラーゲームで、
              <span className="hidden sm:inline"><br /></span>
              <span className="sm:hidden"> </span>
              プレイヤーの一人は残忍なキラーの役割を担う。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full sm:w-auto">
              <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-[#aa0909] hover:bg-red-700 text-white uppercase shadow-lg transition-all transform hover:scale-105">
                トレーラーを見る
              </button>
              <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white uppercase transition-all">
                もっと詳しく
              </button>
            </div>
          </div>
        </div>

        {/* Choose Your Path Section */}
        <section className="py-16 px-4 md:px-10 lg:px-40 bg-[#221010] relative">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col mb-10 text-center">
              <h2 className="text-white text-3xl md:text-4xl uppercase font-['Space_Grotesk'] tracking-tight">道を選べ</h2>
              <div className="h-1 w-20 bg-[#aa0909] mx-auto mt-4 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
              {/* Killer Card */}
              <div className="group relative flex flex-col gap-4 p-6 rounded-xl bg-[#3d1515] border border-[#492222] hover:border-[#aa0909]/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(170,9,9,0.15)]">
                <div className="w-full aspect-video rounded-lg overflow-hidden relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBiRA3jYBCYRcQaO5-0Op61PYIyRdFOZ9E-V3-Lzu1sNgzNlVb_cbDPkXaDn6BJTxWX4sN_WDDaAX5TbfXyBAIdOUMlEhnMRcNG4NrTFqfEysZ7AQgK9smtJeaMSXH740XreR17ASzGl9chnJvMHtxaOTAqXm7FqGeuPqPkwMGkv_pL3apTWM4c6GZNy4mpF6xA5ZyiQXv_CWwa6Q1ogxUI4h8jLIQcCCRBYKsSpqxR0mF8CZwBjlxvoyq9UYvDi1oF_V_eGmSlERw")`
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <VenetianMask className="text-[#aa0909]"/>
                    <span className="text-white uppercase tracking-wider">ザ・キラー</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-[#aa0909] uppercase font-['Space_Grotesk']">キラーとしてプレイ</h3>
                  <p className="text-gray-400 leading-relaxed">
                    内なる怪物を解き放て。独自の力を使ってサバイバーを狩り、捕らえ、エンティティに捧げよ。追跡の技術を極め、誰も逃すな。
                  </p>
                </div>
              </div>

              {/* Survivor Card */}
              <div className="group relative flex flex-col gap-4 p-6 rounded-xl bg-[#15152d] border border-[#492222] hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]">
                <div className="w-full aspect-video rounded-lg overflow-hidden relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAMLEFg2m__5XV8PhcVp6qWJrnw7pOhH5a734ey-SrIdHuPBDDdK2d9qrVpZPjISUFv6gyXuAovFcChK9I4GR5ZQAnHcnwsA_dyMzJMV3OrPh1uFJ85vnKNG-4pbkkkzmj0oqLHtO9fhF7RxXDxtKxkU89DQ6JMc92dOcbWqVyOBpGQuikFuHjxbypv1AKk08g7x-rLnk1VIkEaW8Vs3zuxrxMucj0p5rp5dUZR2uR7w0xAKVv8JjuVQDbRLQgstoD1UNvWmCgSo1Y")`
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 flex items-center gap-2">
                    <Users className="text-blue-400"/>
                    <span className="text-white uppercase tracking-wider">ザ・サバイバー</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-white text-blue-400 uppercase font-['Space_Grotesk']">サバイバーとしてプレイ</h3>
                  <p className="text-gray-400 leading-relaxed">
                    協力して生き延びろ。発電機を修理し、隠れ、キラーを出し抜いて儀式から脱出せよ。この死の鬼ごっこでは一瞬が命取りとなる。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Castlevania Chapter Section */}
        <section className="py-16 px-4 md:px-10 lg:px-40 bg-[#0a0505] border-y border-[#3a1a1a]">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-lg overflow-hidden aspect-[4/3] shadow-2xl shadow-[#aa0909]/10 border border-[#3a1a1a]">
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuBzLPZFzTVUMG13mXOMzoLc1KutUfbs_X2jBLw31LyYmt_am7pBsSxWrrlAKpxfVmg8FUDgpP9HQ_lz2T3KxXSzA900ekCOOLjDdFSt6kdVvHgJIdOLHxtQu-xCFSWiiITVxR435yxdjhQ_Jl8v9G9tJ8PI9wnRmEDkGXOPIgBxzi1ExPEOLCoOyqUhbMySwkmnqVGQNXfiwMV0C1jG9vnQ9SLygpu2OLUBR5aqYQMG372lGIkOc5dNS8KizX0-kYrqEDaKMktD_hM")`
                    }}
                  ></div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/60 to-transparent"></div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <span className="text-[#aa0909] tracking-widest uppercase text-xs sm:text-sm">新アップデート配信中</span>
                  <h2 className="text-white text-3xl sm:text-4xl md:text-5xl leading-tight uppercase tracking-tight font-['Space_Grotesk']">
                    悪魔城ドラキュラ<br/>チャプター
                  </h2>
                </div>
                <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                  霧の中に闇が戻ってくる。闇の魔王ドラキュラとなるか、トレバー・ベルモンドとして闇に立ち向かうか。このチャプターでは、新たなキラー、新たなサバイバー、そして伝説的なマップが登場する。
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button className="h-12 px-6 rounded bg-transparent border border-white/30 text-white text-sm uppercase hover:bg-white hover:text-black transition-colors whitespace-nowrap">
                    パッチノートを見る
                  </button>
                  <button className="h-12 px-6 rounded bg-[#aa0909] text-white text-sm uppercase hover:bg-red-700 transition-colors whitespace-nowrap">
                    チャプターを購入
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest News Section */}
        <section className="py-20 px-4 md:px-10 lg:px-40 bg-[#221010]">
          <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-[#492222] pb-4 gap-2">
              <h2 className="text-white uppercase font-['Space_Grotesk'] tracking-tight text-xl sm:text-2xl">最新ニュース</h2>
              <a className="text-[#aa0909] text-sm uppercase hover:underline whitespace-nowrap" href="#\">すべて見る</a>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Article 1 */}
              <article className="group cursor-pointer flex flex-col gap-3">
                <div className="overflow-hidden rounded-lg aspect-video relative">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuARTfmKOBSNhjkAcId4kXubGCNKg3PkAw-iOeMTyXSMeEKLcqF2Hgi0oW14i7S9pyGM55vqE0JMDPMyQctz1cs1niNoHe0WGZl4I4jC7L0fLrJN47hclZ1bb-u10J483qgSNBY4UdjQ6XJXmUnHHAW4PqZ47ZL9xrOXFHZcItlTxwzPyD_dSrw3xZEpTqA2BOcXfOnCk0Z0sJ7DHGb7GeEQgnwRYyPcWNvoHuWC3O9E1qzf1xHK_py8XTVfgDWN-p-w2We_etBvGMM")`
                    }}
                  ></div>
                  <div className="absolute top-2 left-2 bg-black/80 px-2 py-1 rounded text-white text-xs uppercase tracking-wider">
                    開発者アップデート
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-gray-500 text-xs sm:text-sm font-mono">2023年10月24日</span>
                  <h3 className="text-white leading-tight group-hover:text-[#aa0909] transition-colors">開発チームアップデート | 2023年10月</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">次回のミッドチャプターアップデートで行われるバランス調整やパークの改修について詳しく解説します。</p>
                </div>
              </article>

              {/* Article 2 */}
              <article className="group cursor-pointer flex flex-col gap-3">
                <div className="overflow-hidden rounded-lg aspect-video relative">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuAaQncehRfX3ADDwiHyghubIxbyaYkqyB2pAetCsDW2tCE_1-NrIepx876OcE_IMu6bXTY8ol_f5o0i8zXVle_0rEijTKxI1Ne9J944xiBcRiOZ6vekhYBxV94-aYvsJH6UZGSbJwisDwNbSSpW-R5466c54yZko3o2tM7iV9W5yC7sd4TJ63ufSo1OEu3YiEHUwLSJVzDwXfeMbKH2sfYU2uFH-Fq5s4eVnnDduyKr0XGDeB2mFaihXn4fJ1ekdBdBXj8f9jncsQs")`
                    }}
                  ></div>
                  <div className="absolute top-2 left-2 bg-[#aa0909] px-2 py-1 rounded text-xs uppercase tracking-wider">
                    イベント
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-gray-500 text-xs sm:text-sm font-mono">2023年10月18日</span>
                  <h3 className="text-white leading-tight group-hover:text-[#aa0909] transition-colors">ホーンテッド・バイ・デイライト 2023</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">不気味な季節が到来し、霧が濃くなる。限定のコスメティックとチャレンジをアンロックしよう。</p>
                </div>
              </article>

              {/* Article 3 */}
              <article className="group cursor-pointer flex flex-col gap-3">
                <div className="overflow-hidden rounded-lg aspect-video relative">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuCB_cIehBMbeyqG-0eHdipaQVQNnEhbhzZM84iiELzDgFjoWY9gMX3_nVedPbOZ4xNrI2h6YMnspBzM_w3me92jqDKw6r2l77-4YogPWWl7WA3lY4ByqrN0zueA7cnDd8Cm77exD2y_g8VKJaXAo8JgWAQaEKmvhisLJNk625P3CudG2eG1IbYtpkujYgTpIm-3wnJf4avWLsdh5tjVMvMr_VRma53pc0D_f0Xophbk-ELiQpMWs_NVpgYSprFKQNiYgAYuqofVblk")`
                    }}
                  ></div>
                  <div className="absolute top-2 left-2 bg-purple-600 px-2 py-1 rounded text-xs uppercase tracking-wider">
                    ストア
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-gray-500 text-xs sm:text-sm font-mono">2023年10月10日</span>
                  <h3 className="text-white leading-tight group-hover:text-[#aa0909] transition-colors">新コレクション：モダンテイルズ</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">古典的なおとぎ話をダークなひねりで再構築。ゲーム内ストアで入手可能。</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Sticky Bottom Bar */}
        <div className="sticky bottom-0 z-40 w-full bg-black/95 backdrop-blur border-t border-[#3a1a1a] py-4 px-6 md:px-10 lg:px-40">
          <div className="max-w-[1200px] mx-auto flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col md:flex-row items-center gap-6 w-full justify-center">
              <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6">
                <div className="flex gap-3 text-gray-400">
                  <Monitor className="size-5" title="Windows"/>
                  <Gamepad2 className="size-5" title="Playstation"/>
                  <Gamepad className="size-5" title="Xbox"/>
                </div>
              </div>
              <button className="w-full md:w-auto flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-10 bg-[#aa0909] hover:bg-red-700 text-white uppercase shadow-[0_0_20px_rgba(170,9,9,0.5)] transition-all transform hover:scale-105">
                今すぐプレイ
              </button>
            </div>
            <div className="flex items-center gap-6 opacity-80">
              <div className="flex flex-col items-center justify-center border-2 border-white/20 rounded p-1 size-10">
                <span className="text-gray-400 leading-none" style={{ fontSize: '8px' }}>CERO</span>
                <span className="text-white leading-none">Z</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}