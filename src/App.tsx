import React from 'react';

const App: React.FC = () => {
  return (
    <div style={{ fontFamily: 'sans-serif', color: '#333' }}>
      
      {/* ヘッダー */}
      <div style={{ background: '#06C755', padding: '16px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 24 }}>💬</span>
          <span style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>LINEビューア</span>
        </div>
        <a
          href="https://line-viewer-app.vercel.app"
          style={{
            display: 'inline-block',
            background: 'white',
            color: '#06C755',
            fontSize: 15,
            fontWeight: 'bold',
            padding: '10px 28px',
            borderRadius: 50,
            textDecoration: 'none',
          }}
        >
          今すぐ試す（無料）
        </a>
      </div>

      {/* キャッチコピー */}
      <div style={{ textAlign: 'center', padding: '80px 20px 60px', maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ fontSize: 36, fontWeight: 'bold', lineHeight: 1.5, marginBottom: 20 }}>
          機種変更で<br />
          <span style={{ color: '#06C755' }}>LINEのトーク履歴</span><br />
          消えてない？
        </h1>
        <p style={{ fontSize: 17, color: '#666', lineHeight: 1.8, marginBottom: 12 }}>
          Android ↔ iPhone の移行では<br />
          <strong>14日以上前のトーク履歴は引き継げません。</strong><br />
          でも、txtファイルに保存してあれば大丈夫。
        </p>
        <p style={{ fontSize: 13, color: '#aaa' }}>※週刊文春の方・探偵の方はご利用をお控えください😇</p>
      </div>

      {/* 問題提起 */}
      <div style={{ background: '#f9f9f9', padding: '60px 20px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontSize: 22, marginBottom: 24, textAlign: 'center' }}>😢 こんな経験、ありませんか？</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {[
              'iPhoneに変えたら2年分のトークが消えた',
              'Androidに乗り換えたら大切な会話が見れなくなった',
              'LINEのトーク履歴をPDFで保存・印刷したい',
              '大切な人とのやりとりを記録として残したい',
            ].map((text, i) => (
              <div key={i} style={{ background: 'white', borderRadius: 12, padding: 20, display: 'flex', alignItems: 'flex-start', gap: 10, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <span style={{ color: '#ff4444', flexShrink: 0, fontSize: 18 }}>✕</span>
                <span style={{ fontSize: 15 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 解決策 */}
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <p style={{ fontSize: 15, color: '#999', marginBottom: 8 }}>解決策はシンプル</p>
        <h2 style={{ fontSize: 26, fontWeight: 'bold', color: '#06C755', marginBottom: 12 }}>
          txtファイルをアップロードするだけ！
        </h2>
        <p style={{ fontSize: 15, color: '#666' }}>
          LINEアプリからトーク履歴をtxtでエクスポートして、<br />
          LINEビューアにアップロードするだけで完了。
        </p>
      </div>

      {/* 使い方3ステップ */}
      <div style={{ background: '#f9f9f9', padding: '60px 20px' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 32 }}>使い方は3ステップ</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 }}>
            {[
              { step: '1', title: 'トーク履歴をエクスポート', desc: 'LINEアプリのトーク設定から「トーク履歴を送信」でtxtファイルを保存' },
              { step: '2', title: 'アップロード', desc: 'txtファイルをLINEビューアにアップロードするとLINE風の画面で表示' },
              { step: '3', title: 'PDFで保存', desc: '見やすいLINE形式のままPDFに変換して保存・共有できる' },
            ].map(({ step, title, desc }) => (
              <div key={step} style={{ background: 'white', borderRadius: 12, padding: 24, textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                <div style={{ background: '#06C755', color: 'white', borderRadius: '50%', width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: 20, margin: '0 auto 16px' }}>
                  {step}
                </div>
                <div style={{ fontWeight: 'bold', marginBottom: 8, fontSize: 16 }}>{title}</div>
                <div style={{ fontSize: 14, color: '#666', lineHeight: 1.6 }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 料金 */}
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 32 }}>料金</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 32, flexWrap: 'wrap', marginBottom: 24 }}>
          <div style={{ background: '#f9f9f9', borderRadius: 16, padding: '32px 48px' }}>
            <div style={{ fontSize: 36, fontWeight: 'bold', color: '#06C755' }}>無料</div>
            <div style={{ fontSize: 15, color: '#666', marginTop: 8 }}>1回目のPDF出力</div>
          </div>
          <div style={{ background: '#f9f9f9', borderRadius: 16, padding: '32px 48px' }}>
            <div style={{ fontSize: 36, fontWeight: 'bold', color: '#333' }}>¥1,000</div>
            <div style={{ fontSize: 15, color: '#666', marginTop: 8 }}>2回目以降・30日間使い放題</div>
          </div>
        </div>
        <p style={{ fontSize: 13, color: '#aaa' }}>※合法的な用途に限ります。週刊文春・探偵業の方はご遠慮ください🙏</p>
      </div>

      {/* CTA */}
      <div style={{ background: '#06C755', padding: '60px 20px', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontSize: 24, marginBottom: 8 }}>まずは無料で試してみよう</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 32, fontSize: 15 }}>登録不要・1回目のPDF出力は無料</p>
        <a
          href="https://line-viewer-app.vercel.app"
          style={{
            display: 'inline-block',
            background: 'white',
            color: '#06C755',
            fontSize: 18,
            fontWeight: 'bold',
            padding: '16px 56px',
            borderRadius: 50,
            textDecoration: 'none',
          }}
        >
          今すぐ試す（無料）
        </a>
      </div>

      {/* フッター */}
      <div style={{ borderTop: '1px solid #eee', padding: '32px 20px', textAlign: 'center' }}>
        <p style={{ fontSize: 13, color: '#999', marginBottom: 8 }}>© 2026 LINEビューア</p>
        <p style={{ fontSize: 12, color: '#ccc' }}>
          当サービスはトーク履歴の保存・閲覧を目的としています。<br />
          週刊文春の記者様・探偵業の方は、絶対にご利用しないでください。
        </p>
      </div>

    </div>
  );
};

export default App;
