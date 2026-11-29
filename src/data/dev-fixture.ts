import type { SiteData } from '../lib/validation';
// Development-only synthetic UI test data. Never use as a production fallback.
export const emptyFixture: SiteData = {
 schemaVersion: 1, generatedAt: '2000-01-01T00:00:00Z',
 profile: {id:'preview',status:'published',name_en:'Preview',name_vi:'Xem thử',headline_en:'Exploring business systems.',headline_vi:'Khám phá hệ thống nghiệp vụ.',bio_en:null,bio_vi:null,interests_en:null,interests_vi:null,role_en:null,role_vi:null,affiliation_en:null,affiliation_vi:null,portrait_asset_id:null,brand_logo_asset_id:null,favicon_asset_id:null,cv_url:null,linkedin_url:null,github_url:null,email:null},
 experience:[],education:[],projects:[],credentials:[],posts:[],blocks:[],assets:[]
};

export const populatedFixture: SiteData = {
  "schemaVersion": 1,
  "generatedAt": "2000-01-01T00:00:00Z",
  "profile": {
    "id": "preview",
    "status": "published",
    "name_en": "UI Preview",
    "primary_cta_label_en": "Explore my work",
    "primary_cta_label_vi": "Khám phá dự án",
    "primary_cta_url": "/projects/",
    "secondary_cta_label_en": "Let’s connect",
    "secondary_cta_label_vi": "Kết nối",
    "secondary_cta_url": "mailto:preview@example.invalid",
    "name_vi": "Bản xem thử",
    "headline_en": "Exploring business systems.",
    "headline_vi": "Khám phá hệ thống nghiệp vụ.",
    "bio_en": "This synthetic paragraph tests the rhythm of a research statement, the placement of profile information and the reading width of bilingual content.",
    "bio_vi": "Đoạn văn kiểm thử này dùng để đánh giá nhịp điệu của phần giới thiệu, vị trí thông tin cá nhân và độ rộng nội dung song ngữ.",
    "interests_en": "Process modelling, systems research and information design.",
    "interests_vi": "Mô hình hóa quy trình, nghiên cứu hệ thống và thiết kế thông tin.",
    "role_en": "Sample role",
    "role_vi": "Vai trò mẫu",
    "affiliation_en": "Sample affiliation",
    "affiliation_vi": "Đơn vị mẫu",
    "portrait_asset_id": "test-portrait",
    "brand_logo_asset_id": null,
    "favicon_asset_id": null,
    "cv_url": "https://example.invalid/cv.pdf",
    "linkedin_url": "https://example.invalid/linkedin",
    "github_url": "https://example.invalid/github",
    "email": "preview@example.invalid"
  },
  "experience": [
    {
      "id": "test-exp-0",
      "status": "published",
      "organization": "Test organization A",
      "logo_asset_id": null,
      "role_en": "Sample analyst role",
      "role_vi": "Vai trò phân tích mẫu",
      "start_date": "2026-07",
      "end_date": null,
      "ongoing": true,
      "order": 0
    },
    {
      "id": "test-exp-1",
      "status": "published",
      "organization": "Test organization B",
      "logo_asset_id": null,
      "role_en": "Sample consulting role",
      "role_vi": "Vai trò tư vấn mẫu",
      "start_date": "2026-02",
      "end_date": "2026-06",
      "ongoing": false,
      "order": 1
    },
    {
      "id": "test-exp-2",
      "status": "published",
      "organization": "Test organization C",
      "logo_asset_id": null,
      "role_en": "Sample operations role",
      "role_vi": "Vai trò vận hành mẫu",
      "start_date": "2025-06",
      "end_date": "2025-09",
      "ongoing": false,
      "order": 2
    }
  ],
  "education": [
    {
      "id": "test-edu",
      "status": "published",
      "institution_en": "Test institution",
      "institution_vi": "Cơ sở đào tạo mẫu",
      "program_en": "Sample academic programme",
      "program_vi": "Chương trình học mẫu",
      "start_date": "2023-09",
      "end_date": "2027-03",
      "expected": true,
      "logo_asset_id": null,
      "order": 0
    }
  ],
  "projects": [
    {
      "id": "test-project-1",
      "status": "published",
      "slug": "ui-test-project-1",
      "title_en": "Process model layout",
      "title_vi": "Bố cục mô hình quy trình",
      "summary_en": "Synthetic layout entry for testing text, metadata and visual hierarchy.",
      "summary_vi": "Dữ liệu mẫu để kiểm thử văn bản, metadata và phân cấp thị giác.",
      "category": "Academic",
      "topics_json": [
        "Process"
      ],
      "technologies_json": [
        "Sample tool A",
        "Sample tool B"
      ],
      "start_date": "2026-04",
      "end_date": "2026-06",
      "featured": true,
      "featured_order": 1,
      "thumbnail_asset_id": "test-diagram",
      "repo_url": null,
      "seo_description_en": null,
      "seo_description_vi": null
    },
    {
      "id": "test-project-2",
      "status": "published",
      "slug": "ui-test-project-2",
      "title_en": "Data catalogue layout",
      "title_vi": "Bố cục danh mục dữ liệu",
      "summary_en": "Synthetic layout entry for testing text, metadata and visual hierarchy.",
      "summary_vi": "Dữ liệu mẫu để kiểm thử văn bản, metadata và phân cấp thị giác.",
      "category": "Personal",
      "topics_json": [
        "Data"
      ],
      "technologies_json": [
        "Sample tool A",
        "Sample tool B"
      ],
      "start_date": "2026-04",
      "end_date": "2026-06",
      "featured": true,
      "featured_order": 2,
      "thumbnail_asset_id": "test-grid",
      "repo_url": null,
      "seo_description_en": null,
      "seo_description_vi": null
    },
    {
      "id": "test-project-3",
      "status": "published",
      "slug": "ui-test-project-3",
      "title_en": "Service workflow layout",
      "title_vi": "Bố cục luồng dịch vụ",
      "summary_en": "Synthetic layout entry for testing text, metadata and visual hierarchy.",
      "summary_vi": "Dữ liệu mẫu để kiểm thử văn bản, metadata và phân cấp thị giác.",
      "category": "Professional",
      "topics_json": [
        "Process"
      ],
      "technologies_json": [
        "Sample tool A",
        "Sample tool B"
      ],
      "start_date": "2026-04",
      "end_date": "2026-06",
      "featured": true,
      "featured_order": 3,
      "thumbnail_asset_id": "test-flow",
      "repo_url": null,
      "seo_description_en": null,
      "seo_description_vi": null
    },
    {
      "id": "test-project-4",
      "status": "published",
      "slug": "ui-test-project-4",
      "title_en": "Missing thumbnail test",
      "title_vi": "Kiểm thử thiếu hình ảnh",
      "summary_en": "Synthetic layout entry for testing text, metadata and visual hierarchy.",
      "summary_vi": "Dữ liệu mẫu để kiểm thử văn bản, metadata và phân cấp thị giác.",
      "category": "Academic",
      "topics_json": [
        "Research"
      ],
      "technologies_json": [
        "Sample tool A",
        "Sample tool B"
      ],
      "start_date": "2026-04",
      "end_date": "2026-06",
      "featured": true,
      "featured_order": 4,
      "thumbnail_asset_id": null,
      "repo_url": null,
      "seo_description_en": null,
      "seo_description_vi": null
    },
    {
      "id": "test-project-5",
      "status": "published",
      "slug": "ui-test-project-5",
      "title_en": "Long project title and metadata wrapping test",
      "title_vi": "Kiểm thử tiêu đề dự án dài và xuống dòng",
      "summary_en": "Synthetic layout entry for testing text, metadata and visual hierarchy.",
      "summary_vi": "Dữ liệu mẫu để kiểm thử văn bản, metadata và phân cấp thị giác.",
      "category": "Personal",
      "topics_json": [
        "Data"
      ],
      "technologies_json": [
        "Sample tool A",
        "Sample tool B"
      ],
      "start_date": "2026-04",
      "end_date": "2026-06",
      "featured": true,
      "featured_order": 5,
      "thumbnail_asset_id": "test-grid",
      "repo_url": null,
      "seo_description_en": null,
      "seo_description_vi": null
    },
    {
      "id": "test-project-6",
      "status": "published",
      "slug": "ui-test-project-6",
      "title_en": "Compact tile layout",
      "title_vi": "Bố cục tile thu gọn",
      "summary_en": "Synthetic layout entry for testing text, metadata and visual hierarchy.",
      "summary_vi": "Dữ liệu mẫu để kiểm thử văn bản, metadata và phân cấp thị giác.",
      "category": "Professional",
      "topics_json": [
        "Research"
      ],
      "technologies_json": [
        "Sample tool A",
        "Sample tool B"
      ],
      "start_date": "2026-04",
      "end_date": "2026-06",
      "featured": true,
      "featured_order": 6,
      "thumbnail_asset_id": "test-diagram",
      "repo_url": null,
      "seo_description_en": null,
      "seo_description_vi": null
    }
  ],
  "credentials": [
    {
      "id": "test-cred-1",
      "status": "published",
      "title_en": "Credential layout test 1",
      "title_vi": "Kiểm thử bố cục chứng chỉ 1",
      "issuer": "Sample issuer",
      "issue_date": "2026-01",
      "expiry_date": null,
      "score": null,
      "image_asset_id": "test-media-a",
      "issuer_logo_asset_id": "test-portrait",
      "description_en": "A synthetic short description with **bold** text for the layout preview.",
      "skills_json": ["Analysis", "Testing"],
      "verification_url": null,
      "featured": true,
      "featured_order": 1
    },
    {
      "id": "test-cred-2",
      "status": "published",
      "title_en": "Credential layout test 2",
      "title_vi": "Kiểm thử bố cục chứng chỉ 2",
      "issuer": "Sample issuer",
      "issue_date": "2026-01",
      "expiry_date": null,
      "score": null,
      "image_asset_id": "test-media-b",
      "issuer_logo_asset_id": "test-portrait",
      "description_en": "This synthetic description exercises a longer credential layout. It is intentionally not a real certificate.\n\nThis second paragraph is used to test an expanded description across the full available reading width. This second paragraph is used to test an expanded description across the full available reading width. This second paragraph is used to test an expanded description across the full available reading width. This second paragraph is used to test an expanded description across the full available reading width. This second paragraph is used to test an expanded description across the full available reading width. \n\n- First sample learning outcome\n- Second sample learning outcome",
      "skills_json": ["Sample skill", "Another sample skill"],
      "verification_url": null,
      "featured": true,
      "featured_order": 2
    },
    {
      "id": "test-cred-3",
      "status": "published",
      "title_en": "Credential layout test 3",
      "title_vi": "Kiểm thử bố cục chứng chỉ 3",
      "issuer": "Sample issuer",
      "issue_date": "2026-01",
      "expiry_date": null,
      "score": null,
      "image_asset_id": null,
      "issuer_logo_asset_id": "test-portrait",
      "description_en": null,
      "verification_url": null,
      "featured": true,
      "featured_order": 3
    }
  ],
  "posts": [
    {
      "id": "test-post-1",
      "status": "published",
      "slug": "ui-test-note-1",
      "title_en": "Testing the reading rhythm",
      "title_vi": "Kiểm thử nhịp đọc",
      "summary_en": "Synthetic reading sample; this is not a published article.",
      "summary_vi": "Đoạn kiểm thử bố cục đọc; không phải bài viết công bố.",
      "topics_json": [
        "Research"
      ],
      "published_date": "2026-11-20",
      "updated_date": null,
      "seo_description_en": null,
      "seo_description_vi": null
    },
    {
      "id": "test-post-2",
      "status": "published",
      "slug": "ui-test-note-2",
      "title_en": "Testing a longer research note title",
      "title_vi": "Kiểm thử tiêu đề ghi chú dài",
      "summary_en": "Synthetic reading sample; this is not a published article.",
      "summary_vi": "Đoạn kiểm thử bố cục đọc; không phải bài viết công bố.",
      "topics_json": [
        "Process"
      ],
      "published_date": "2026-10-08",
      "updated_date": null,
      "seo_description_en": null,
      "seo_description_vi": null
    },
    {
      "id": "test-post-3",
      "status": "published",
      "slug": "ui-test-note-3",
      "title_en": "Testing bilingual note metadata",
      "title_vi": "Kiểm thử metadata song ngữ",
      "summary_en": "Synthetic reading sample; this is not a published article.",
      "summary_vi": "Đoạn kiểm thử bố cục đọc; không phải bài viết công bố.",
      "topics_json": [
        "Data"
      ],
      "published_date": "2026-09-15",
      "updated_date": null,
      "seo_description_en": null,
      "seo_description_vi": null
    }
  ],
  "blocks": [
    {
      "id": "test-project-1-en-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-en-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-en-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-en-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-en-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-en-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-1-en-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-1-en-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-vi-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-vi-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-vi-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-vi-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-vi-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-1-vi-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-1-vi-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-1-vi-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-1",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-en-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-en-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-en-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-en-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-en-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-en-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-2-en-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-2-en-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-vi-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-vi-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-vi-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-vi-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-vi-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-2-vi-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-2-vi-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-2-vi-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-2",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-en-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-en-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-en-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-en-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-en-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-en-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-3-en-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-3-en-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-vi-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-vi-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-vi-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-vi-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-vi-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-3-vi-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-3-vi-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-3-vi-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-3",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-en-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-en-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-en-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-en-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-en-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-en-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-4-en-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-4-en-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-vi-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-vi-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-vi-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-vi-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-vi-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-4-vi-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-4-vi-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-4-vi-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-4",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-en-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-en-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-en-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-en-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-en-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-en-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-5-en-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-5-en-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-vi-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-vi-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-vi-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-vi-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-vi-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-5-vi-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-5-vi-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-5-vi-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-5",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-en-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-en-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-en-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-en-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-en-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-en-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-6-en-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-6-en-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-vi-1",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-vi-2",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-vi-3",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-vi-4",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-vi-5",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-project-6-vi-6",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-project-6-vi-7",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-project-6-vi-8",
      "status": "published",
      "owner_type": "project",
      "owner_id": "test-project-6",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-en-1",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-en-2",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-en-3",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-en-4",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-en-5",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-en-6",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-post-1-en-7",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-post-1-en-8",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-vi-1",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-vi-2",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-vi-3",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-vi-4",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-vi-5",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-1-vi-6",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-post-1-vi-7",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-post-1-vi-8",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-1",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-en-1",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-en-2",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-en-3",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-en-4",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-en-5",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-en-6",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-post-2-en-7",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-post-2-en-8",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-vi-1",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-vi-2",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-vi-3",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-vi-4",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-vi-5",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-2-vi-6",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-post-2-vi-7",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-post-2-vi-8",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-2",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-en-1",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Context",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-en-2",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "This is **synthetic test text**. It checks paragraph width, typography and spacing. No statement here describes actual professional work.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-en-3",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Visual test",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-en-4",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-en-5",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Table and code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-en-6",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Field",
          "Value"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-post-3-en-7",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-post-3-en-8",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "en",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Preview content only.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-vi-1",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 1,
      "type": "heading",
      "heading_level": 2,
      "anchor": "context",
      "text": "Bối cảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-vi-2",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 2,
      "type": "markdown",
      "heading_level": null,
      "anchor": null,
      "text": "Đây là **văn bản kiểm thử** độ rộng, typography và khoảng cách. Không mô tả công việc thực tế.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-vi-3",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 3,
      "type": "heading",
      "heading_level": 2,
      "anchor": "visual-test",
      "text": "Kiểm thử hình ảnh",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-vi-4",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 4,
      "type": "image",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": "test-diagram",
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-vi-5",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 5,
      "type": "heading",
      "heading_level": 2,
      "anchor": "table-test",
      "text": "Bảng và code",
      "asset_id": null,
      "url": null,
      "payload_json": null
    },
    {
      "id": "test-post-3-vi-6",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 6,
      "type": "table",
      "heading_level": null,
      "anchor": null,
      "text": null,
      "asset_id": null,
      "url": null,
      "payload_json": {
        "headers": [
          "Trường",
          "Giá trị"
        ],
        "rows": [
          [
            "A",
            "Test value"
          ],
          [
            "B",
            "Longer test value"
          ]
        ]
      }
    },
    {
      "id": "test-post-3-vi-7",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 7,
      "type": "code",
      "heading_level": null,
      "anchor": null,
      "text": "const preview = true;",
      "asset_id": null,
      "url": null,
      "payload_json": {
        "language": "js"
      }
    },
    {
      "id": "test-post-3-vi-8",
      "status": "published",
      "owner_type": "post",
      "owner_id": "test-post-3",
      "locale": "vi",
      "order": 8,
      "type": "quote",
      "heading_level": null,
      "anchor": null,
      "text": "Chỉ là nội dung kiểm thử.",
      "asset_id": null,
      "url": null,
      "payload_json": null
    }
  ],
  "assets": [
    {
      "id": "test-portrait",
      "status": "published",
      "kind": "image",
      "public_url": "media/__preview/portrait.png",
      "alt_en": "Synthetic UI test graphic",
      "alt_vi": "Hình kiểm thử giao diện",
      "caption_en": "UI test media — not project evidence.",
      "caption_vi": "Hình kiểm thử — không phải minh chứng dự án.",
      "width": 360,
      "height": 420
    },
    {
      "id": "test-diagram",
      "status": "published",
      "kind": "image",
      "public_url": "media/__preview/diagram.png",
      "alt_en": "Synthetic UI test graphic",
      "alt_vi": "Hình kiểm thử giao diện",
      "caption_en": "UI test media — not project evidence.",
      "caption_vi": "Hình kiểm thử — không phải minh chứng dự án.",
      "width": 840,
      "height": 480
    },
    {
      "id": "test-grid",
      "status": "published",
      "kind": "image",
      "public_url": "media/__preview/grid.png",
      "alt_en": "Synthetic UI test graphic",
      "alt_vi": "Hình kiểm thử giao diện",
      "caption_en": "UI test media — not project evidence.",
      "caption_vi": "Hình kiểm thử — không phải minh chứng dự án.",
      "width": 840,
      "height": 480
    },
    {
      "id": "test-flow",
      "status": "published",
      "kind": "image",
      "public_url": "media/__preview/flow.png",
      "alt_en": "Synthetic UI test graphic",
      "alt_vi": "Hình kiểm thử giao diện",
      "caption_en": "UI test media — not project evidence.",
      "caption_vi": "Hình kiểm thử — không phải minh chứng dự án.",
      "width": 840,
      "height": 480
    },
    {
      "id": "test-media-a",
      "status": "published",
      "kind": "image",
      "public_url": "media/__preview/media-a.png",
      "alt_en": "Synthetic UI test graphic",
      "alt_vi": "Hình kiểm thử giao diện",
      "caption_en": "UI test media — not project evidence.",
      "caption_vi": "Hình kiểm thử — không phải minh chứng dự án.",
      "width": 680,
      "height": 480
    },
    {
      "id": "test-media-b",
      "status": "published",
      "kind": "image",
      "public_url": "media/__preview/media-b.png",
      "alt_en": "Synthetic UI test graphic",
      "alt_vi": "Hình kiểm thử giao diện",
      "caption_en": "UI test media — not project evidence.",
      "caption_vi": "Hình kiểm thử — không phải minh chứng dự án.",
      "width": 480,
      "height": 680
    }
  ]
};

// V5 gallery examples are synthetic, local-only and use existing fixture assets.
const galleryFixtureIds=['test-diagram','test-grid','test-flow','test-media-a','test-media-b'];
for(const [locale,owner_type,owner_id] of [
 ['en','post','test-post-1'],['vi','post','test-post-1'],['en','project','test-project-1']
] as const){
 for(const [i,layout,count] of [[0,'row',2],[1,'row',3],[2,'row',5],[3,'grid',4],[4,'featured-top',4],[5,'featured-top',5],[6,'featured-left',4],[7,'featured-left',5],[8,'row',4],[9,'row',2],[10,'featured-left',5]] as const){
  populatedFixture.blocks.push({id:`gallery-test-${owner_type}-${locale}-${i}`,status:'published',owner_type,owner_id,locale,order:20+i,type:'gallery',heading_level:null,anchor:null,text:i===0||i===1||i===4||i===7?(locale==='vi'?'Nhóm ảnh kiểm thử.':'Synthetic gallery preview.'):null,asset_id:null,url:null,payload_json:{layout,asset_ids:galleryFixtureIds.slice(0,count),caption_mode:i===0||i===1||i===4||i===7?'shared':i===2||i===6?'none':i===3||i===9||i===10?'selected':'individual',...(i===3||i===9||i===10?{caption_asset_ids:['test-grid']}: {})}});
 }
}

export const fixture = process.env.PREVIEW_EMPTY === "1" ? emptyFixture : populatedFixture;
