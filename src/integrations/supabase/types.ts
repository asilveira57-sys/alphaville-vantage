export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      broker_profiles: {
        Row: {
          active: boolean
          created_at: string
          creci: string | null
          display_name: string
          photo_url: string | null
          role_title: string | null
          tagline: string | null
          updated_at: string
          user_id: string
          whatsapp: string | null
        }
        Insert: {
          active?: boolean
          created_at?: string
          creci?: string | null
          display_name: string
          photo_url?: string | null
          role_title?: string | null
          tagline?: string | null
          updated_at?: string
          user_id: string
          whatsapp?: string | null
        }
        Update: {
          active?: boolean
          created_at?: string
          creci?: string | null
          display_name?: string
          photo_url?: string | null
          role_title?: string | null
          tagline?: string | null
          updated_at?: string
          user_id?: string
          whatsapp?: string | null
        }
        Relationships: []
      }
      cities: {
        Row: {
          created_at: string
          id: string
          name: string
          slug: string
          sort_priority: number
          uf: string
        }
        Insert: {
          created_at?: string
          id?: string
          name: string
          slug: string
          sort_priority?: number
          uf: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          slug?: string
          sort_priority?: number
          uf?: string
        }
        Relationships: []
      }
      city_patches: {
        Row: {
          city: string
          id: string
        }
        Insert: {
          city: string
          id: string
        }
        Update: {
          city?: string
          id?: string
        }
        Relationships: []
      }
      city_review_queue: {
        Row: {
          created_at: string
          id: string
          property_id: string | null
          raw_city: string | null
          reason: string
          resolved_at: string | null
          source_url: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          property_id?: string | null
          raw_city?: string | null
          reason: string
          resolved_at?: string | null
          source_url?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          property_id?: string | null
          raw_city?: string | null
          reason?: string
          resolved_at?: string | null
          source_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "city_review_queue_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      cms_audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_label: string | null
          created_at: string
          details: Json
          entity_id: string | null
          entity_type: string
          id: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_label?: string | null
          created_at?: string
          details?: Json
          entity_id?: string | null
          entity_type: string
          id?: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_label?: string | null
          created_at?: string
          details?: Json
          entity_id?: string | null
          entity_type?: string
          id?: string
        }
        Relationships: []
      }
      condominium_aliases: {
        Row: {
          alias: string
          condominium_id: string | null
          created_at: string
          id: string
          is_not_condominium: boolean
          normalized_alias: string
          updated_at: string
        }
        Insert: {
          alias: string
          condominium_id?: string | null
          created_at?: string
          id?: string
          is_not_condominium?: boolean
          normalized_alias: string
          updated_at?: string
        }
        Update: {
          alias?: string
          condominium_id?: string | null
          created_at?: string
          id?: string
          is_not_condominium?: boolean
          normalized_alias?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "condominium_aliases_condominium_id_fkey"
            columns: ["condominium_id"]
            isOneToOne: false
            referencedRelation: "condominiums"
            referencedColumns: ["id"]
          },
        ]
      }
      condominiums: {
        Row: {
          address: string | null
          amenities: string[]
          cover_image_url: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          postal_code: string | null
          region: string | null
          slug: string
          status: string
          street_id: string | null
          units_count: number | null
          updated_at: string
          usage: string | null
          year_built: number | null
        }
        Insert: {
          address?: string | null
          amenities?: string[]
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          postal_code?: string | null
          region?: string | null
          slug: string
          status?: string
          street_id?: string | null
          units_count?: number | null
          updated_at?: string
          usage?: string | null
          year_built?: number | null
        }
        Update: {
          address?: string | null
          amenities?: string[]
          cover_image_url?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          postal_code?: string | null
          region?: string | null
          slug?: string
          status?: string
          street_id?: string | null
          units_count?: number | null
          updated_at?: string
          usage?: string | null
          year_built?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "condominiums_street_id_fkey"
            columns: ["street_id"]
            isOneToOne: false
            referencedRelation: "streets"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          ip_hash: string | null
          landing_page: string | null
          message: string
          name: string
          phone: string | null
          user_agent: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          ip_hash?: string | null
          landing_page?: string | null
          message: string
          name: string
          phone?: string | null
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          ip_hash?: string | null
          landing_page?: string | null
          message?: string
          name?: string
          phone?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      content_generation_jobs: {
        Row: {
          category: string | null
          created_at: string
          created_by: string | null
          editorial_page_id: string | null
          error: string | null
          finished_at: string | null
          id: string
          model: string
          prompt: string | null
          result: Json | null
          status: string
          topic: string
        }
        Insert: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          editorial_page_id?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          model: string
          prompt?: string | null
          result?: Json | null
          status?: string
          topic: string
        }
        Update: {
          category?: string | null
          created_at?: string
          created_by?: string | null
          editorial_page_id?: string | null
          error?: string | null
          finished_at?: string | null
          id?: string
          model?: string
          prompt?: string | null
          result?: Json | null
          status?: string
          topic?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_generation_jobs_editorial_page_id_fkey"
            columns: ["editorial_page_id"]
            isOneToOne: false
            referencedRelation: "editorial_pages"
            referencedColumns: ["id"]
          },
        ]
      }
      cron_hook_runs: {
        Row: {
          created_at: string
          details: Json
          hook: string
          id: string
        }
        Insert: {
          created_at?: string
          details?: Json
          hook: string
          id?: string
        }
        Update: {
          created_at?: string
          details?: Json
          hook?: string
          id?: string
        }
        Relationships: []
      }
      cron_secrets: {
        Row: {
          created_at: string
          name: string
          secret: string
        }
        Insert: {
          created_at?: string
          name: string
          secret: string
        }
        Update: {
          created_at?: string
          name?: string
          secret?: string
        }
        Relationships: []
      }
      cta_blocks: {
        Row: {
          active: boolean
          allowed_content_types: string[]
          button_label: string | null
          button_url: string | null
          conversion_context: string | null
          created_at: string
          created_by: string | null
          cta_type: string
          description: string | null
          display_order: number
          icon: string | null
          id: string
          image_url: string | null
          internal_name: string
          secondary_button_label: string | null
          secondary_button_url: string | null
          title: string
          tracking_source: string | null
          updated_at: string
          variant: string
        }
        Insert: {
          active?: boolean
          allowed_content_types?: string[]
          button_label?: string | null
          button_url?: string | null
          conversion_context?: string | null
          created_at?: string
          created_by?: string | null
          cta_type?: string
          description?: string | null
          display_order?: number
          icon?: string | null
          id?: string
          image_url?: string | null
          internal_name: string
          secondary_button_label?: string | null
          secondary_button_url?: string | null
          title: string
          tracking_source?: string | null
          updated_at?: string
          variant?: string
        }
        Update: {
          active?: boolean
          allowed_content_types?: string[]
          button_label?: string | null
          button_url?: string | null
          conversion_context?: string | null
          created_at?: string
          created_by?: string | null
          cta_type?: string
          description?: string | null
          display_order?: number
          icon?: string | null
          id?: string
          image_url?: string | null
          internal_name?: string
          secondary_button_label?: string | null
          secondary_button_url?: string | null
          title?: string
          tracking_source?: string | null
          updated_at?: string
          variant?: string
        }
        Relationships: []
      }
      cta_defaults: {
        Row: {
          content_type: string
          cta_id: string | null
          updated_at: string
        }
        Insert: {
          content_type: string
          cta_id?: string | null
          updated_at?: string
        }
        Update: {
          content_type?: string
          cta_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cta_defaults_cta_id_fkey"
            columns: ["cta_id"]
            isOneToOne: false
            referencedRelation: "cta_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      development_partners: {
        Row: {
          active: boolean
          created_at: string
          description: string | null
          empreendimento_slugs: string[]
          id: string
          logo_url: string | null
          name: string
          slug: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          description?: string | null
          empreendimento_slugs?: string[]
          id?: string
          logo_url?: string | null
          name: string
          slug: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          description?: string | null
          empreendimento_slugs?: string[]
          id?: string
          logo_url?: string | null
          name?: string
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      editorial_pages: {
        Row: {
          author_id: string | null
          bairro: string | null
          canonical_url: string | null
          cards: Json
          categoria_editorial: string | null
          cidade: string | null
          condominio: string | null
          content_type: string
          conversion_context: string | null
          created_at: string
          cta_button_label: string | null
          cta_button_url: string | null
          imoveis_label: string | null
          imoveis_url: string | null
          cta_hidden: boolean
          cta_id: string | null
          cta_text: string | null
          cta_title: string | null
          development_details: Json
          display_order: number
          excerpt: string | null
          faq: Json
          featured_image: string | null
          focus_keyword: string | null
          gallery_images: string[]
          help_button_label: string | null
          help_button_url: string | null
          help_text: string | null
          help_title: string | null
          hero_eyebrow: string | null
          html_content: string
          id: string
          intencao_imobiliaria: string | null
          is_featured: boolean
          meta_description: string | null
          meta_keywords: string | null
          meta_title: string | null
          og_description: string | null
          og_image: string | null
          og_title: string | null
          perfil_publico: string | null
          personalization_enabled: boolean
          properties_block_enabled: boolean
          properties_block_title: string | null
          properties_condo_terms: string[]
          properties_excluded_ids: string[]
          properties_included_ids: string[]
          published_at: string | null
          reading_minutes: number | null
          regiao: string | null
          related_condominium: string | null
          related_neighborhood: string | null
          related_post_ids: string[]
          robots_follow: boolean
          robots_index: boolean
          schema_type: string
          secondary_keywords: string[]
          slug: string
          social_image: string | null
          status: string
          tags: string[]
          tags_contextuais: string[]
          tipos_imovel_relacionados: string[]
          title: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          bairro?: string | null
          canonical_url?: string | null
          cards?: Json
          categoria_editorial?: string | null
          cidade?: string | null
          condominio?: string | null
          content_type: string
          conversion_context?: string | null
          created_at?: string
          cta_button_label?: string | null
          cta_button_url?: string | null
          imoveis_label?: string | null
          imoveis_url?: string | null
          cta_hidden?: boolean
          cta_id?: string | null
          cta_text?: string | null
          cta_title?: string | null
          development_details?: Json
          display_order?: number
          excerpt?: string | null
          faq?: Json
          featured_image?: string | null
          focus_keyword?: string | null
          gallery_images?: string[]
          help_button_label?: string | null
          help_button_url?: string | null
          help_text?: string | null
          help_title?: string | null
          hero_eyebrow?: string | null
          html_content?: string
          id?: string
          intencao_imobiliaria?: string | null
          is_featured?: boolean
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          perfil_publico?: string | null
          personalization_enabled?: boolean
          properties_block_enabled?: boolean
          properties_block_title?: string | null
          properties_condo_terms?: string[]
          properties_excluded_ids?: string[]
          properties_included_ids?: string[]
          published_at?: string | null
          reading_minutes?: number | null
          regiao?: string | null
          related_condominium?: string | null
          related_neighborhood?: string | null
          related_post_ids?: string[]
          robots_follow?: boolean
          robots_index?: boolean
          schema_type?: string
          secondary_keywords?: string[]
          slug: string
          social_image?: string | null
          status?: string
          tags?: string[]
          tags_contextuais?: string[]
          tipos_imovel_relacionados?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          bairro?: string | null
          canonical_url?: string | null
          cards?: Json
          categoria_editorial?: string | null
          cidade?: string | null
          condominio?: string | null
          content_type?: string
          conversion_context?: string | null
          created_at?: string
          cta_button_label?: string | null
          cta_button_url?: string | null
          imoveis_label?: string | null
          imoveis_url?: string | null
          cta_hidden?: boolean
          cta_id?: string | null
          cta_text?: string | null
          cta_title?: string | null
          development_details?: Json
          display_order?: number
          excerpt?: string | null
          faq?: Json
          featured_image?: string | null
          focus_keyword?: string | null
          gallery_images?: string[]
          help_button_label?: string | null
          help_button_url?: string | null
          help_text?: string | null
          help_title?: string | null
          hero_eyebrow?: string | null
          html_content?: string
          id?: string
          intencao_imobiliaria?: string | null
          is_featured?: boolean
          meta_description?: string | null
          meta_keywords?: string | null
          meta_title?: string | null
          og_description?: string | null
          og_image?: string | null
          og_title?: string | null
          perfil_publico?: string | null
          personalization_enabled?: boolean
          properties_block_enabled?: boolean
          properties_block_title?: string | null
          properties_condo_terms?: string[]
          properties_excluded_ids?: string[]
          properties_included_ids?: string[]
          published_at?: string | null
          reading_minutes?: number | null
          regiao?: string | null
          related_condominium?: string | null
          related_neighborhood?: string | null
          related_post_ids?: string[]
          robots_follow?: boolean
          robots_index?: boolean
          schema_type?: string
          secondary_keywords?: string[]
          slug?: string
          social_image?: string | null
          status?: string
          tags?: string[]
          tags_contextuais?: string[]
          tipos_imovel_relacionados?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "editorial_pages_cta_id_fkey"
            columns: ["cta_id"]
            isOneToOne: false
            referencedRelation: "cta_blocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "editorial_pages_related_condominium_fkey"
            columns: ["related_condominium"]
            isOneToOne: false
            referencedRelation: "condominiums"
            referencedColumns: ["id"]
          },
        ]
      }
      email_batches: {
        Row: {
          campaign_id: string
          completed_at: string | null
          created_at: string
          error: string | null
          id: string
          payload: Json | null
          provider_result: Json | null
          status: string
        }
        Insert: {
          campaign_id: string
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          payload?: Json | null
          provider_result?: Json | null
          status?: string
        }
        Update: {
          campaign_id?: string
          completed_at?: string | null
          created_at?: string
          error?: string | null
          id?: string
          payload?: Json | null
          provider_result?: Json | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_batches_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaign_tests: {
        Row: {
          campaign_id: string
          created_at: string
          error: string | null
          id: string
          provider_id: string | null
          recipient: string
          requested_by: string
          status: string
          updated_at: string
        }
        Insert: {
          campaign_id: string
          created_at?: string
          error?: string | null
          id?: string
          provider_id?: string | null
          recipient: string
          requested_by: string
          status?: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          error?: string | null
          id?: string
          provider_id?: string | null
          recipient?: string
          requested_by?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_campaign_tests_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          assunto: string
          audience_tag: string | null
          blocks: Json
          created_at: string
          id: string
          nome: string
          pause_reason: string | null
          slug: string
          started_at: string | null
          status: string
          updated_at: string
        }
        Insert: {
          assunto: string
          audience_tag?: string | null
          blocks?: Json
          created_at?: string
          id?: string
          nome: string
          pause_reason?: string | null
          slug: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          assunto?: string
          audience_tag?: string | null
          blocks?: Json
          created_at?: string
          id?: string
          nome?: string
          pause_reason?: string | null
          slug?: string
          started_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_contacts: {
        Row: {
          consentimento_data: string | null
          consentimento_interno_log: Json
          consentimento_ip: string | null
          consentimento_texto: string | null
          created_at: string
          data_cadastro_original: string
          descadastrado_em: string | null
          email: string
          envios_sem_abrir: number
          id: string
          nome: string
          origem: string
          risco_liberado: boolean
          status: string
          tags: string[]
          ultima_abertura: string | null
          ultimo_clique: string | null
          ultimo_envio: string | null
          updated_at: string
          validacao: string
        }
        Insert: {
          consentimento_data?: string | null
          consentimento_interno_log?: Json
          consentimento_ip?: string | null
          consentimento_texto?: string | null
          created_at?: string
          data_cadastro_original?: string
          descadastrado_em?: string | null
          email: string
          envios_sem_abrir?: number
          id?: string
          nome?: string
          origem?: string
          risco_liberado?: boolean
          status?: string
          tags?: string[]
          ultima_abertura?: string | null
          ultimo_clique?: string | null
          ultimo_envio?: string | null
          updated_at?: string
          validacao?: string
        }
        Update: {
          consentimento_data?: string | null
          consentimento_interno_log?: Json
          consentimento_ip?: string | null
          consentimento_texto?: string | null
          created_at?: string
          data_cadastro_original?: string
          descadastrado_em?: string | null
          email?: string
          envios_sem_abrir?: number
          id?: string
          nome?: string
          origem?: string
          risco_liberado?: boolean
          status?: string
          tags?: string[]
          ultima_abertura?: string | null
          ultimo_clique?: string | null
          ultimo_envio?: string | null
          updated_at?: string
          validacao?: string
        }
        Relationships: []
      }
      email_dispatch_log: {
        Row: {
          created_at: string
          error: string | null
          id: string
          lead_id: string | null
          recipient: string
          status: string
          template_name: string
        }
        Insert: {
          created_at?: string
          error?: string | null
          id?: string
          lead_id?: string | null
          recipient: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error?: string | null
          id?: string
          lead_id?: string | null
          recipient?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_marketing_events: {
        Row: {
          id: string
          occurred_at: string
          processed_at: string
          provider_id: string
          type: string
        }
        Insert: {
          id: string
          occurred_at: string
          processed_at?: string
          provider_id: string
          type: string
        }
        Update: {
          id?: string
          occurred_at?: string
          processed_at?: string
          provider_id?: string
          type?: string
        }
        Relationships: []
      }
      email_marketing_settings: {
        Row: {
          admin_alert: string | null
          batch_size: number
          daily_limit: number
          id: boolean
          last_request_at: string | null
          lease_owner: string | null
          lease_until: string | null
          requests_per_second: number
          sending_enabled: boolean
          updated_at: string
        }
        Insert: {
          admin_alert?: string | null
          batch_size?: number
          daily_limit?: number
          id?: boolean
          last_request_at?: string | null
          lease_owner?: string | null
          lease_until?: string | null
          requests_per_second?: number
          sending_enabled?: boolean
          updated_at?: string
        }
        Update: {
          admin_alert?: string | null
          batch_size?: number
          daily_limit?: number
          id?: boolean
          last_request_at?: string | null
          lease_owner?: string | null
          lease_until?: string | null
          requests_per_second?: number
          sending_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      email_sends: {
        Row: {
          batch_id: string | null
          bounced_at: string | null
          campaign_id: string
          clicked_at: string | null
          complained_at: string | null
          contact_id: string
          created_at: string
          delivered_at: string | null
          error: string | null
          id: string
          opened_at: string | null
          provider_id: string | null
          sent_at: string | null
          status: string
          unsubscribed_at: string | null
        }
        Insert: {
          batch_id?: string | null
          bounced_at?: string | null
          campaign_id: string
          clicked_at?: string | null
          complained_at?: string | null
          contact_id: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          id?: string
          opened_at?: string | null
          provider_id?: string | null
          sent_at?: string | null
          status?: string
          unsubscribed_at?: string | null
        }
        Update: {
          batch_id?: string | null
          bounced_at?: string | null
          campaign_id?: string
          clicked_at?: string | null
          complained_at?: string | null
          contact_id?: string
          created_at?: string
          delivered_at?: string | null
          error?: string | null
          id?: string
          opened_at?: string | null
          provider_id?: string | null
          sent_at?: string | null
          status?: string
          unsubscribed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_sends_batch_id_fkey"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "email_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_sends_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_sends_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "email_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_template_settings: {
        Row: {
          cta_label: string | null
          cta_url: string | null
          enabled: boolean
          heading: string | null
          intro: string | null
          outro: string | null
          recipient_override: string | null
          subject: string | null
          template_name: string
          updated_at: string
        }
        Insert: {
          cta_label?: string | null
          cta_url?: string | null
          enabled?: boolean
          heading?: string | null
          intro?: string | null
          outro?: string | null
          recipient_override?: string | null
          subject?: string | null
          template_name: string
          updated_at?: string
        }
        Update: {
          cta_label?: string | null
          cta_url?: string | null
          enabled?: boolean
          heading?: string | null
          intro?: string | null
          outro?: string | null
          recipient_override?: string | null
          subject?: string | null
          template_name?: string
          updated_at?: string
        }
        Relationships: []
      }
      empreendimento_media: {
        Row: {
          active: boolean
          alt_text: string | null
          caption: string | null
          created_at: string
          credit: string | null
          empreendimento_slug: string
          id: string
          is_cover: boolean
          sort_order: number
          source: string | null
          title: string | null
          updated_at: string
          url: string
        }
        Insert: {
          active?: boolean
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          credit?: string | null
          empreendimento_slug: string
          id?: string
          is_cover?: boolean
          sort_order?: number
          source?: string | null
          title?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          active?: boolean
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          credit?: string | null
          empreendimento_slug?: string
          id?: string
          is_cover?: boolean
          sort_order?: number
          source?: string | null
          title?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: []
      }
      empreendimento_plans: {
        Row: {
          active: boolean
          area_label: string | null
          category: string | null
          created_at: string
          credit: string | null
          description: string | null
          embed_url: string | null
          empreendimento_slug: string
          id: string
          image_url: string | null
          kind: string
          sort_order: number
          source: string | null
          thumb_url: string | null
          title: string | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          area_label?: string | null
          category?: string | null
          created_at?: string
          credit?: string | null
          description?: string | null
          embed_url?: string | null
          empreendimento_slug: string
          id?: string
          image_url?: string | null
          kind?: string
          sort_order?: number
          source?: string | null
          thumb_url?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          area_label?: string | null
          category?: string | null
          created_at?: string
          credit?: string | null
          description?: string | null
          embed_url?: string | null
          empreendimento_slug?: string
          id?: string
          image_url?: string | null
          kind?: string
          sort_order?: number
          source?: string | null
          thumb_url?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      financing_banks: {
        Row: {
          accepts_fgts: boolean
          active: boolean
          allows_price: boolean
          allows_sac: boolean
          annual_rate: number
          created_at: string
          display_order: number
          id: string
          logo_url: string | null
          max_financing_pct: number
          max_term_months: number
          min_down_payment_pct: number
          min_term_months: number
          name: string
          notes: string | null
          site_url: string | null
          slug: string
          updated_at: string
        }
        Insert: {
          accepts_fgts?: boolean
          active?: boolean
          allows_price?: boolean
          allows_sac?: boolean
          annual_rate?: number
          created_at?: string
          display_order?: number
          id?: string
          logo_url?: string | null
          max_financing_pct?: number
          max_term_months?: number
          min_down_payment_pct?: number
          min_term_months?: number
          name: string
          notes?: string | null
          site_url?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          accepts_fgts?: boolean
          active?: boolean
          allows_price?: boolean
          allows_sac?: boolean
          annual_rate?: number
          created_at?: string
          display_order?: number
          id?: string
          logo_url?: string | null
          max_financing_pct?: number
          max_term_months?: number
          min_down_payment_pct?: number
          min_term_months?: number
          name?: string
          notes?: string | null
          site_url?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      financing_settings: {
        Row: {
          default_annual_rate: number
          fgts_example_amount: number
          id: number
          max_term_months: number
          min_down_payment_pct: number
          updated_at: string
        }
        Insert: {
          default_annual_rate?: number
          fgts_example_amount?: number
          id?: number
          max_term_months?: number
          min_down_payment_pct?: number
          updated_at?: string
        }
        Update: {
          default_annual_rate?: number
          fgts_example_amount?: number
          id?: number
          max_term_months?: number
          min_down_payment_pct?: number
          updated_at?: string
        }
        Relationships: []
      }
      financing_simulations: {
        Row: {
          amortization_system: string
          annual_rate: number
          bank_id: string | null
          bank_name: string | null
          campaign: string | null
          converted_to_lead: boolean
          created_at: string
          down_payment: number
          down_payment_pct: number
          financed_amount: number
          first_installment: number
          id: string
          landing_page: string | null
          last_installment: number
          lead_email: string | null
          lead_name: string | null
          lead_phone: string | null
          medium: string | null
          priority_level: string
          property_id: string | null
          property_slug: string | null
          property_value: number
          qualification_score: number
          referrer: string | null
          source: string
          suggested_min_income: number
          term_months: number
          total_interest: number
          total_paid: number
          updated_at: string
          used_fgts: boolean
        }
        Insert: {
          amortization_system: string
          annual_rate: number
          bank_id?: string | null
          bank_name?: string | null
          campaign?: string | null
          converted_to_lead?: boolean
          created_at?: string
          down_payment: number
          down_payment_pct: number
          financed_amount: number
          first_installment: number
          id?: string
          landing_page?: string | null
          last_installment: number
          lead_email?: string | null
          lead_name?: string | null
          lead_phone?: string | null
          medium?: string | null
          priority_level?: string
          property_id?: string | null
          property_slug?: string | null
          property_value: number
          qualification_score?: number
          referrer?: string | null
          source?: string
          suggested_min_income: number
          term_months: number
          total_interest: number
          total_paid: number
          updated_at?: string
          used_fgts?: boolean
        }
        Update: {
          amortization_system?: string
          annual_rate?: number
          bank_id?: string | null
          bank_name?: string | null
          campaign?: string | null
          converted_to_lead?: boolean
          created_at?: string
          down_payment?: number
          down_payment_pct?: number
          financed_amount?: number
          first_installment?: number
          id?: string
          landing_page?: string | null
          last_installment?: number
          lead_email?: string | null
          lead_name?: string | null
          lead_phone?: string | null
          medium?: string | null
          priority_level?: string
          property_id?: string | null
          property_slug?: string | null
          property_value?: number
          qualification_score?: number
          referrer?: string | null
          source?: string
          suggested_min_income?: number
          term_months?: number
          total_interest?: number
          total_paid?: number
          updated_at?: string
          used_fgts?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "financing_simulations_bank_id_fkey"
            columns: ["bank_id"]
            isOneToOne: false
            referencedRelation: "financing_banks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financing_simulations_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_base: {
        Row: {
          category: string
          content: string
          created_at: string
          id: string
          tags: string[]
          title: string
          updated_at: string
        }
        Insert: {
          category: string
          content: string
          created_at?: string
          id?: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          category?: string
          content?: string
          created_at?: string
          id?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          created_at: string
          email: string | null
          handled_at: string | null
          handled_by: string | null
          id: string
          landing_page: string | null
          name: string | null
          payload: Json
          phone: string | null
          source: string
          source_id: string
          source_label: string
          source_table: string
          status: string
          summary: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          landing_page?: string | null
          name?: string | null
          payload?: Json
          phone?: string | null
          source: string
          source_id: string
          source_label: string
          source_table: string
          status?: string
          summary?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          handled_at?: string | null
          handled_by?: string | null
          id?: string
          landing_page?: string | null
          name?: string | null
          payload?: Json
          phone?: string | null
          source?: string
          source_id?: string
          source_label?: string
          source_table?: string
          status?: string
          summary?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      media_kit_access_log: {
        Row: {
          action: string
          created_at: string
          id: string
          partner_id: string | null
          property_id: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          partner_id?: string | null
          property_id?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          partner_id?: string | null
          property_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "media_kit_access_log_partner_id_fkey"
            columns: ["partner_id"]
            isOneToOne: false
            referencedRelation: "partner_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "media_kit_access_log_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      media_library: {
        Row: {
          alt_text: string | null
          caption: string | null
          created_at: string
          description: string | null
          folder: string
          height: number | null
          id: string
          is_decorative: boolean
          mime_type: string | null
          original_filename: string
          size_bytes: number | null
          storage_path: string
          title: string | null
          updated_at: string
          uploaded_by: string | null
          url: string
          width: number | null
        }
        Insert: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          description?: string | null
          folder?: string
          height?: number | null
          id?: string
          is_decorative?: boolean
          mime_type?: string | null
          original_filename: string
          size_bytes?: number | null
          storage_path: string
          title?: string | null
          updated_at?: string
          uploaded_by?: string | null
          url: string
          width?: number | null
        }
        Update: {
          alt_text?: string | null
          caption?: string | null
          created_at?: string
          description?: string | null
          folder?: string
          height?: number | null
          id?: string
          is_decorative?: boolean
          mime_type?: string | null
          original_filename?: string
          size_bytes?: number | null
          storage_path?: string
          title?: string | null
          updated_at?: string
          uploaded_by?: string | null
          url?: string
          width?: number | null
        }
        Relationships: []
      }
      media_usage: {
        Row: {
          content_id: string
          content_label: string | null
          content_type: string
          created_at: string
          id: string
          media_id: string
          usage_kind: string
        }
        Insert: {
          content_id: string
          content_label?: string | null
          content_type: string
          created_at?: string
          id?: string
          media_id: string
          usage_kind?: string
        }
        Update: {
          content_id?: string
          content_label?: string | null
          content_type?: string
          created_at?: string
          id?: string
          media_id?: string
          usage_kind?: string
        }
        Relationships: [
          {
            foreignKeyName: "media_usage_media_id_fkey"
            columns: ["media_id"]
            isOneToOne: false
            referencedRelation: "media_library"
            referencedColumns: ["id"]
          },
        ]
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          is_active: boolean
          source: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          is_active?: boolean
          source?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_active?: boolean
          source?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      opportunity_subscribers: {
        Row: {
          audience: string
          broadcast_added_at: string | null
          campaign: string | null
          consent_at: string
          consent_email: boolean
          consent_ip: string | null
          consent_text: string
          consent_user_agent: string | null
          consent_whatsapp: boolean
          created_at: string
          email: string | null
          filters: Json
          id: string
          landing_page: string | null
          name: string
          notes: string | null
          phone: string | null
          policy_version: string
          referrer: string | null
          source: string
          unsubscribed_at: string | null
          updated_at: string
        }
        Insert: {
          audience?: string
          broadcast_added_at?: string | null
          campaign?: string | null
          consent_at?: string
          consent_email?: boolean
          consent_ip?: string | null
          consent_text: string
          consent_user_agent?: string | null
          consent_whatsapp?: boolean
          created_at?: string
          email?: string | null
          filters?: Json
          id?: string
          landing_page?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          policy_version: string
          referrer?: string | null
          source?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Update: {
          audience?: string
          broadcast_added_at?: string | null
          campaign?: string | null
          consent_at?: string
          consent_email?: boolean
          consent_ip?: string | null
          consent_text?: string
          consent_user_agent?: string | null
          consent_whatsapp?: boolean
          created_at?: string
          email?: string | null
          filters?: Json
          id?: string
          landing_page?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          policy_version?: string
          referrer?: string | null
          source?: string
          unsubscribed_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      opportunity_valuations: {
        Row: {
          comparables: Json
          computed_at: string
          computed_by: string | null
          delta_pct: number | null
          id: string
          method: string
          property_id: string
          property_sqm_price: number
          reference_sqm_price: number
          sample_size: number
          source_label: string
          window_months: number
        }
        Insert: {
          comparables?: Json
          computed_at?: string
          computed_by?: string | null
          delta_pct?: number | null
          id?: string
          method: string
          property_id: string
          property_sqm_price: number
          reference_sqm_price: number
          sample_size: number
          source_label: string
          window_months?: number
        }
        Update: {
          comparables?: Json
          computed_at?: string
          computed_by?: string | null
          delta_pct?: number | null
          id?: string
          method?: string
          property_id?: string
          property_sqm_price?: number
          reference_sqm_price?: number
          sample_size?: number
          source_label?: string
          window_months?: number
        }
        Relationships: [
          {
            foreignKeyName: "opportunity_valuations_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      partner_profiles: {
        Row: {
          agreement_accepted_at: string | null
          agreement_ip: string | null
          agreement_version: string | null
          company: string | null
          created_at: string
          creci: string
          email: string | null
          full_name: string
          id: string
          phone: string
          review_notes: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          agreement_accepted_at?: string | null
          agreement_ip?: string | null
          agreement_version?: string | null
          company?: string | null
          created_at?: string
          creci: string
          email?: string | null
          full_name: string
          id?: string
          phone: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agreement_accepted_at?: string | null
          agreement_ip?: string | null
          agreement_version?: string | null
          company?: string | null
          created_at?: string
          creci?: string
          email?: string | null
          full_name?: string
          id?: string
          phone?: string
          review_notes?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
        }
        Relationships: []
      }
      properties: {
        Row: {
          accepts_exchange: boolean | null
          address: string | null
          address_number: string | null
          area_built: number | null
          area_total: number | null
          area_useful: number | null
          audit_exempt: boolean
          audit_exempt_at: string | null
          audit_exempt_reason: string | null
          audit_issues: Json | null
          audit_status: string | null
          bathrooms: number | null
          bedrooms: number | null
          card_image_url: string | null
          city: string | null
          condo_fee: number | null
          condominium_id: string | null
          condominium_name: string | null
          created_at: string
          descricao_original: string | null
          descricao_seo: string | null
          description: string | null
          external_ref: string | null
          extracted_at: string | null
          furnished: boolean | null
          category: string | null
          feature_slugs: string[] | null
          features: string[] | null
          furnishing: string | null
          id: string
          images: Json
          in_acervo: boolean
          internal_code: string | null
          iptu: number | null
          iptu_period: string | null
          is_launch: boolean | null
          large_image_url: string | null
          last_seen_at: string | null
          lavabos: number | null
          listing_price: number | null
          listing_rent_price: number | null
          listing_sale_group: number | null
          manual_overrides: Json | null
          neighborhood: string | null
          opportunity_expires_at: string | null
          opportunity_headline: string | null
          opportunity_published_at: string | null
          opportunity_rank: number | null
          opportunity_reason: string | null
          opportunity_status: string
          parking: number | null
          parking_covered: number | null
          parking_uncovered: number | null
          postal_code: string | null
          previous_codes: string[]
          price_rent: number | null
          price_sale: number | null
          property_type: string | null
          proposal_status: string | null
          proposal_status_at: string | null
          purpose: string | null
          raw: Json | null
          region: string | null
          review_status: string | null
          search_condo_norm: string | null
          search_condo_num: string | null
          search_hay: string | null
          search_post: string | null
          search_pre: string | null
          seo_description: string | null
          seo_generated_at: string | null
          seo_title: string | null
          seo_used_ai: boolean | null
          slug: string
          source_id: string | null
          source_url: string | null
          state: string | null
          status: string
          street_id: string | null
          street_match_confidence: number | null
          street_match_type: string | null
          suites: number | null
          thumb_source: string | null
          title: string
          univen_empreendimento: string | null
          univen_purpose: string | null
          updated_at: string
        }
        Insert: {
          accepts_exchange?: boolean | null
          address?: string | null
          address_number?: string | null
          area_built?: number | null
          area_total?: number | null
          area_useful?: number | null
          audit_exempt?: boolean
          audit_exempt_at?: string | null
          audit_exempt_reason?: string | null
          audit_issues?: Json | null
          audit_status?: string | null
          bathrooms?: number | null
          bedrooms?: number | null
          card_image_url?: string | null
          city?: string | null
          condo_fee?: number | null
          condominium_id?: string | null
          condominium_name?: string | null
          created_at?: string
          descricao_original?: string | null
          descricao_seo?: string | null
          description?: string | null
          external_ref?: string | null
          extracted_at?: string | null
          furnished?: boolean | null
          category?: string | null
          features?: string[] | null
          furnishing?: string | null
          id?: string
          images?: Json
          in_acervo?: boolean
          internal_code?: string | null
          iptu?: number | null
          iptu_period?: string | null
          is_launch?: boolean | null
          large_image_url?: string | null
          last_seen_at?: string | null
          lavabos?: number | null
          listing_price?: number | null
          listing_rent_price?: number | null
          listing_sale_group?: number | null
          manual_overrides?: Json | null
          neighborhood?: string | null
          opportunity_expires_at?: string | null
          opportunity_headline?: string | null
          opportunity_published_at?: string | null
          opportunity_rank?: number | null
          opportunity_reason?: string | null
          opportunity_status?: string
          parking?: number | null
          parking_covered?: number | null
          parking_uncovered?: number | null
          postal_code?: string | null
          previous_codes?: string[]
          price_rent?: number | null
          price_sale?: number | null
          property_type?: string | null
          proposal_status?: string | null
          proposal_status_at?: string | null
          purpose?: string | null
          raw?: Json | null
          region?: string | null
          review_status?: string | null
          search_condo_norm?: string | null
          search_condo_num?: string | null
          search_hay?: string | null
          search_post?: string | null
          search_pre?: string | null
          seo_description?: string | null
          seo_generated_at?: string | null
          seo_title?: string | null
          seo_used_ai?: boolean | null
          slug: string
          source_id?: string | null
          source_url?: string | null
          state?: string | null
          status?: string
          street_id?: string | null
          street_match_confidence?: number | null
          street_match_type?: string | null
          suites?: number | null
          thumb_source?: string | null
          title: string
          univen_empreendimento?: string | null
          univen_purpose?: string | null
          updated_at?: string
        }
        Update: {
          accepts_exchange?: boolean | null
          address?: string | null
          address_number?: string | null
          area_built?: number | null
          area_total?: number | null
          area_useful?: number | null
          audit_exempt?: boolean
          audit_exempt_at?: string | null
          audit_exempt_reason?: string | null
          audit_issues?: Json | null
          audit_status?: string | null
          bathrooms?: number | null
          bedrooms?: number | null
          card_image_url?: string | null
          city?: string | null
          condo_fee?: number | null
          condominium_id?: string | null
          condominium_name?: string | null
          created_at?: string
          descricao_original?: string | null
          descricao_seo?: string | null
          description?: string | null
          external_ref?: string | null
          extracted_at?: string | null
          furnished?: boolean | null
          category?: string | null
          features?: string[] | null
          furnishing?: string | null
          id?: string
          images?: Json
          in_acervo?: boolean
          internal_code?: string | null
          iptu?: number | null
          iptu_period?: string | null
          is_launch?: boolean | null
          large_image_url?: string | null
          last_seen_at?: string | null
          lavabos?: number | null
          listing_price?: number | null
          listing_rent_price?: number | null
          listing_sale_group?: number | null
          manual_overrides?: Json | null
          neighborhood?: string | null
          opportunity_expires_at?: string | null
          opportunity_headline?: string | null
          opportunity_published_at?: string | null
          opportunity_rank?: number | null
          opportunity_reason?: string | null
          opportunity_status?: string
          parking?: number | null
          parking_covered?: number | null
          parking_uncovered?: number | null
          postal_code?: string | null
          previous_codes?: string[]
          price_rent?: number | null
          price_sale?: number | null
          property_type?: string | null
          proposal_status?: string | null
          proposal_status_at?: string | null
          purpose?: string | null
          raw?: Json | null
          region?: string | null
          review_status?: string | null
          search_condo_norm?: string | null
          search_condo_num?: string | null
          search_hay?: string | null
          search_post?: string | null
          search_pre?: string | null
          seo_description?: string | null
          seo_generated_at?: string | null
          seo_title?: string | null
          seo_used_ai?: boolean | null
          slug?: string
          source_id?: string | null
          source_url?: string | null
          state?: string | null
          status?: string
          street_id?: string | null
          street_match_confidence?: number | null
          street_match_type?: string | null
          suites?: number | null
          thumb_source?: string | null
          title?: string
          univen_empreendimento?: string | null
          univen_purpose?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "properties_condominium_id_fkey"
            columns: ["condominium_id"]
            isOneToOne: false
            referencedRelation: "condominiums"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "properties_street_id_fkey"
            columns: ["street_id"]
            isOneToOne: false
            referencedRelation: "streets"
            referencedColumns: ["id"]
          },
        ]
      }
      property_imports: {
        Row: {
          committed_at: string | null
          created_at: string
          created_by: string | null
          draft: Json
          duplicates: Json
          external_code: string | null
          id: string
          log: Json
          parser: string
          property_id: string | null
          raw: Json
          source_label: string
          source_url: string
          status: string
          summary: Json
          updated_at: string
        }
        Insert: {
          committed_at?: string | null
          created_at?: string
          created_by?: string | null
          draft?: Json
          duplicates?: Json
          external_code?: string | null
          id?: string
          log?: Json
          parser?: string
          property_id?: string | null
          raw?: Json
          source_label?: string
          source_url: string
          status?: string
          summary?: Json
          updated_at?: string
        }
        Update: {
          committed_at?: string | null
          created_at?: string
          created_by?: string | null
          draft?: Json
          duplicates?: Json
          external_code?: string | null
          id?: string
          log?: Json
          parser?: string
          property_id?: string | null
          raw?: Json
          source_label?: string
          source_url?: string
          status?: string
          summary?: Json
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_imports_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_price_audit: {
        Row: {
          applied: boolean
          applied_at: string | null
          applied_by: string | null
          created_at: string
          current_value: number | null
          field: string
          found_raw: string | null
          found_value: number | null
          id: string
          property_id: string
          ratio: number | null
          reason: string | null
          reverted_at: string | null
          run_id: string
          source_url: string | null
          status: string
        }
        Insert: {
          applied?: boolean
          applied_at?: string | null
          applied_by?: string | null
          created_at?: string
          current_value?: number | null
          field: string
          found_raw?: string | null
          found_value?: number | null
          id?: string
          property_id: string
          ratio?: number | null
          reason?: string | null
          reverted_at?: string | null
          run_id: string
          source_url?: string | null
          status: string
        }
        Update: {
          applied?: boolean
          applied_at?: string | null
          applied_by?: string | null
          created_at?: string
          current_value?: number | null
          field?: string
          found_raw?: string | null
          found_value?: number | null
          id?: string
          property_id?: string
          ratio?: number | null
          reason?: string | null
          reverted_at?: string | null
          run_id?: string
          source_url?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_price_audit_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_price_history: {
        Row: {
          id: string
          observed_at: string
          price_rent: number | null
          price_sale: number | null
          property_id: string
          source: string
        }
        Insert: {
          id?: string
          observed_at?: string
          price_rent?: number | null
          price_sale?: number | null
          property_id: string
          source?: string
        }
        Update: {
          id?: string
          observed_at?: string
          price_rent?: number | null
          price_sale?: number | null
          property_id?: string
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_price_history_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      property_streets: {
        Row: {
          created_at: string
          id: string
          manually_confirmed: boolean
          match_confidence: number
          match_type: string
          property_id: string
          street_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          manually_confirmed?: boolean
          match_confidence?: number
          match_type: string
          property_id: string
          street_id: string
        }
        Update: {
          created_at?: string
          id?: string
          manually_confirmed?: boolean
          match_confidence?: number
          match_type?: string
          property_id?: string
          street_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "property_streets_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "property_streets_street_id_fkey"
            columns: ["street_id"]
            isOneToOne: false
            referencedRelation: "streets"
            referencedColumns: ["id"]
          },
        ]
      }
      property_view_daily: {
        Row: {
          day: string
          property_id: string
          views: number
        }
        Insert: {
          day?: string
          property_id: string
          views?: number
        }
        Update: {
          day?: string
          property_id?: string
          views?: number
        }
        Relationships: [
          {
            foreignKeyName: "property_view_daily_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
        ]
      }
      proposal_items: {
        Row: {
          broker_note: string | null
          id: string
          position: number
          price_rent_at_send: number | null
          price_sale_at_send: number | null
          property_id: string
          proposal_id: string
        }
        Insert: {
          broker_note?: string | null
          id?: string
          position?: number
          price_rent_at_send?: number | null
          price_sale_at_send?: number | null
          property_id: string
          proposal_id: string
        }
        Update: {
          broker_note?: string | null
          id?: string
          position?: number
          price_rent_at_send?: number | null
          price_sale_at_send?: number | null
          property_id?: string
          proposal_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "proposal_items_property_id_fkey"
            columns: ["property_id"]
            isOneToOne: false
            referencedRelation: "properties"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "proposal_items_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      proposals: {
        Row: {
          broker_user_id: string
          client_name: string
          client_phone: string | null
          created_at: string
          created_by: string | null
          expires_at: string
          first_viewed_at: string | null
          id: string
          last_viewed_at: string | null
          message: string | null
          status: string
          token: string
          updated_at: string
          view_count: number
        }
        Insert: {
          broker_user_id: string
          client_name: string
          client_phone?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string
          first_viewed_at?: string | null
          id?: string
          last_viewed_at?: string | null
          message?: string | null
          status?: string
          token: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          broker_user_id?: string
          client_name?: string
          client_phone?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string
          first_viewed_at?: string | null
          id?: string
          last_viewed_at?: string | null
          message?: string | null
          status?: string
          token?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "proposals_broker_user_id_fkey"
            columns: ["broker_user_id"]
            isOneToOne: false
            referencedRelation: "broker_profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      real_estate_radar_leads: {
        Row: {
          answers_json: Json
          campaign: string | null
          content: string | null
          conversion_context: string
          created_at: string
          form_version: string
          id: string
          interest_type: string
          landing_page: string | null
          lead_current_city: string | null
          lead_email: string | null
          lead_name: string
          lead_phone: string | null
          medium: string | null
          preferred_contact_channel: string | null
          preferred_contact_period: string | null
          priority_level: string
          privacy_consent: boolean
          privacy_consent_at: string | null
          profile_summary: string | null
          qualification_score: number
          recommended_next_step: string | null
          referrer: string | null
          source: string
          status: string
          term: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          answers_json?: Json
          campaign?: string | null
          content?: string | null
          conversion_context?: string
          created_at?: string
          form_version?: string
          id?: string
          interest_type: string
          landing_page?: string | null
          lead_current_city?: string | null
          lead_email?: string | null
          lead_name: string
          lead_phone?: string | null
          medium?: string | null
          preferred_contact_channel?: string | null
          preferred_contact_period?: string | null
          priority_level?: string
          privacy_consent?: boolean
          privacy_consent_at?: string | null
          profile_summary?: string | null
          qualification_score?: number
          recommended_next_step?: string | null
          referrer?: string | null
          source?: string
          status?: string
          term?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          answers_json?: Json
          campaign?: string | null
          content?: string | null
          conversion_context?: string
          created_at?: string
          form_version?: string
          id?: string
          interest_type?: string
          landing_page?: string | null
          lead_current_city?: string | null
          lead_email?: string | null
          lead_name?: string
          lead_phone?: string | null
          medium?: string | null
          preferred_contact_channel?: string | null
          preferred_contact_period?: string | null
          priority_level?: string
          privacy_consent?: boolean
          privacy_consent_at?: string | null
          profile_summary?: string | null
          qualification_score?: number
          recommended_next_step?: string | null
          referrer?: string | null
          source?: string
          status?: string
          term?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      recrawl_patches: {
        Row: {
          applied_at: string | null
          created_at: string
          id: string
          patch: Json
        }
        Insert: {
          applied_at?: string | null
          created_at?: string
          id: string
          patch: Json
        }
        Update: {
          applied_at?: string | null
          created_at?: string
          id?: string
          patch?: Json
        }
        Relationships: []
      }
      scraper_runs: {
        Row: {
          error: string | null
          finished_at: string | null
          id: string
          pages_crawled: number
          properties_upserted: number
          started_at: string
          status: string
          triggered_by: string | null
        }
        Insert: {
          error?: string | null
          finished_at?: string | null
          id?: string
          pages_crawled?: number
          properties_upserted?: number
          started_at?: string
          status?: string
          triggered_by?: string | null
        }
        Update: {
          error?: string | null
          finished_at?: string | null
          id?: string
          pages_crawled?: number
          properties_upserted?: number
          started_at?: string
          status?: string
          triggered_by?: string | null
        }
        Relationships: []
      }
      search_leads: {
        Row: {
          channel: string
          consent_contact: boolean
          consent_text: string | null
          created_at: string
          email: string | null
          filters: Json
          id: string
          ip_hash: string | null
          name: string
          phone: string | null
          property_ids: string[]
          result_count: number
          search_query: string | null
          search_url: string
          user_agent: string | null
        }
        Insert: {
          channel?: string
          consent_contact?: boolean
          consent_text?: string | null
          created_at?: string
          email?: string | null
          filters?: Json
          id?: string
          ip_hash?: string | null
          name: string
          phone?: string | null
          property_ids?: string[]
          result_count?: number
          search_query?: string | null
          search_url: string
          user_agent?: string | null
        }
        Update: {
          channel?: string
          consent_contact?: boolean
          consent_text?: string | null
          created_at?: string
          email?: string | null
          filters?: Json
          id?: string
          ip_hash?: string | null
          name?: string
          phone?: string | null
          property_ids?: string[]
          result_count?: number
          search_query?: string | null
          search_url?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      seo_redirects: {
        Row: {
          active: boolean
          created_at: string
          id: string
          new_url: string
          note: string | null
          old_url: string
          redirect_type: number
        }
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          new_url: string
          note?: string | null
          old_url: string
          redirect_type?: number
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          new_url?: string
          note?: string | null
          old_url?: string
          redirect_type?: number
        }
        Relationships: []
      }
      seo_runs: {
        Row: {
          created_at: string
          error: string | null
          http_status: number | null
          id: string
          kind: string
          triggered_by: string
          urls_count: number
        }
        Insert: {
          created_at?: string
          error?: string | null
          http_status?: number | null
          id?: string
          kind: string
          triggered_by?: string
          urls_count?: number
        }
        Update: {
          created_at?: string
          error?: string | null
          http_status?: number | null
          id?: string
          kind?: string
          triggered_by?: string
          urls_count?: number
        }
        Relationships: []
      }
      seo_state: {
        Row: {
          id: boolean
          indexnow_last_run_at: string | null
          sitemap_purged_at: string
          updated_at: string
        }
        Insert: {
          id?: boolean
          indexnow_last_run_at?: string | null
          sitemap_purged_at?: string
          updated_at?: string
        }
        Update: {
          id?: boolean
          indexnow_last_run_at?: string | null
          sitemap_purged_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      signup_attempts: {
        Row: {
          created_at: string
          id: string
          ip_hash: string
          kind: string
        }
        Insert: {
          created_at?: string
          id?: string
          ip_hash: string
          kind: string
        }
        Update: {
          created_at?: string
          id?: string
          ip_hash?: string
          kind?: string
        }
        Relationships: []
      }
      source_missing: {
        Row: {
          first_missed_at: string
          last_missed_at: string
          misses: number
          source_id: string
        }
        Insert: {
          first_missed_at?: string
          last_missed_at?: string
          misses?: number
          source_id: string
        }
        Update: {
          first_missed_at?: string
          last_missed_at?: string
          misses?: number
          source_id?: string
        }
        Relationships: []
      }
      source_reconciliation_runs: {
        Row: {
          alerts: Json | null
          approved_at: string | null
          details: Json
          error: string | null
          errors: Json
          finished_at: string | null
          id: string
          imported: number
          merged: number
          missing_in_portal: number | null
          origin_count: number | null
          paths_updated: number
          paused: number
          pending_deactivation: Json | null
          portal_active: number | null
          portal_paused: number | null
          reactivated: number
          sitemap_count: number | null
          started_at: string
          status: string
          triggered_by: string
        }
        Insert: {
          alerts?: Json | null
          approved_at?: string | null
          details?: Json
          error?: string | null
          errors?: Json
          finished_at?: string | null
          id?: string
          imported?: number
          merged?: number
          missing_in_portal?: number | null
          origin_count?: number | null
          paths_updated?: number
          paused?: number
          pending_deactivation?: Json | null
          portal_active?: number | null
          portal_paused?: number | null
          reactivated?: number
          sitemap_count?: number | null
          started_at?: string
          status?: string
          triggered_by?: string
        }
        Update: {
          alerts?: Json | null
          approved_at?: string | null
          details?: Json
          error?: string | null
          errors?: Json
          finished_at?: string | null
          id?: string
          imported?: number
          merged?: number
          missing_in_portal?: number | null
          origin_count?: number | null
          paths_updated?: number
          paused?: number
          pending_deactivation?: Json | null
          portal_active?: number | null
          portal_paused?: number | null
          reactivated?: number
          sitemap_count?: number | null
          started_at?: string
          status?: string
          triggered_by?: string
        }
        Relationships: []
      }
      street_aliases: {
        Row: {
          alias: string
          created_at: string
          id: string
          normalized_alias: string
          street_id: string
        }
        Insert: {
          alias: string
          created_at?: string
          id?: string
          normalized_alias: string
          street_id: string
        }
        Update: {
          alias?: string
          created_at?: string
          id?: string
          normalized_alias?: string
          street_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "street_aliases_street_id_fkey"
            columns: ["street_id"]
            isOneToOne: false
            referencedRelation: "streets"
            referencedColumns: ["id"]
          },
        ]
      }
      street_guides: {
        Row: {
          canonical_override: string | null
          city: string | null
          created_at: string
          created_by: string | null
          display_order: number
          faq: Json
          h1: string | null
          hub_section: string | null
          id: string
          intro_text: string | null
          latitude: number | null
          long_description: string | null
          longitude: number | null
          meta_description: string | null
          name: string
          nearby_points: Json
          neighborhood: string | null
          og_image: string | null
          profile_tags: string[]
          published_at: string | null
          region: string | null
          related_condo_ids: string[]
          related_property_ids: string[]
          related_regions: string[]
          related_street_ids: string[]
          search_radius_km: number | null
          seo_priority: number
          seo_title: string | null
          short_description: string | null
          slug: string
          sources: Json
          status: Database["public"]["Enums"]["street_guide_status"]
          updated_at: string
          via_type: Database["public"]["Enums"]["street_via_type"]
        }
        Insert: {
          canonical_override?: string | null
          city?: string | null
          created_at?: string
          created_by?: string | null
          display_order?: number
          faq?: Json
          h1?: string | null
          hub_section?: string | null
          id?: string
          intro_text?: string | null
          latitude?: number | null
          long_description?: string | null
          longitude?: number | null
          meta_description?: string | null
          name: string
          nearby_points?: Json
          neighborhood?: string | null
          og_image?: string | null
          profile_tags?: string[]
          published_at?: string | null
          region?: string | null
          related_condo_ids?: string[]
          related_property_ids?: string[]
          related_regions?: string[]
          related_street_ids?: string[]
          search_radius_km?: number | null
          seo_priority?: number
          seo_title?: string | null
          short_description?: string | null
          slug: string
          sources?: Json
          status?: Database["public"]["Enums"]["street_guide_status"]
          updated_at?: string
          via_type?: Database["public"]["Enums"]["street_via_type"]
        }
        Update: {
          canonical_override?: string | null
          city?: string | null
          created_at?: string
          created_by?: string | null
          display_order?: number
          faq?: Json
          h1?: string | null
          hub_section?: string | null
          id?: string
          intro_text?: string | null
          latitude?: number | null
          long_description?: string | null
          longitude?: number | null
          meta_description?: string | null
          name?: string
          nearby_points?: Json
          neighborhood?: string | null
          og_image?: string | null
          profile_tags?: string[]
          published_at?: string | null
          region?: string | null
          related_condo_ids?: string[]
          related_property_ids?: string[]
          related_regions?: string[]
          related_street_ids?: string[]
          search_radius_km?: number | null
          seo_priority?: number
          seo_title?: string | null
          short_description?: string | null
          slug?: string
          sources?: Json
          status?: Database["public"]["Enums"]["street_guide_status"]
          updated_at?: string
          via_type?: Database["public"]["Enums"]["street_via_type"]
        }
        Relationships: []
      }
      streets: {
        Row: {
          access_information: string | null
          active: boolean
          canonical_url: string | null
          city: string | null
          commercial_profile: string | null
          created_at: string
          created_by: string | null
          cta_hidden: boolean
          cta_id: string | null
          description: string | null
          faq: Json
          featured: boolean
          gallery_images: Json
          h1: string | null
          hero_image: string | null
          hero_image_alt: string | null
          history: string | null
          id: string
          latitude: number | null
          longitude: number | null
          manually_reviewed: boolean
          map_embed: string | null
          name: string
          nearby: Json | null
          nearby_business_centers: Json
          nearby_condominium_ids: string[]
          nearby_hospitals: Json
          nearby_landmarks: Json
          nearby_neighborhoods: string[]
          nearby_restaurants: Json
          nearby_schools: Json
          nearby_services: Json
          nearby_shopping_centers: Json
          nearby_street_ids: string[]
          nearby_supermarkets: Json
          neighborhood: string | null
          official_name: string | null
          og_description: string | null
          og_title: string | null
          parking_information: string | null
          postal_code_end: string | null
          postal_code_start: string | null
          public_transport_information: string | null
          published_at: string | null
          real_estate_profile: string | null
          residential_profile: string | null
          robots_follow: boolean
          robots_index: boolean
          seo_description: string | null
          seo_keywords: string | null
          seo_title: string | null
          short_description: string | null
          short_name: string | null
          slug: string
          social_image: string | null
          state: string | null
          status: string
          street_type: string | null
          traffic_information: string | null
          updated_at: string
        }
        Insert: {
          access_information?: string | null
          active?: boolean
          canonical_url?: string | null
          city?: string | null
          commercial_profile?: string | null
          created_at?: string
          created_by?: string | null
          cta_hidden?: boolean
          cta_id?: string | null
          description?: string | null
          faq?: Json
          featured?: boolean
          gallery_images?: Json
          h1?: string | null
          hero_image?: string | null
          hero_image_alt?: string | null
          history?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          manually_reviewed?: boolean
          map_embed?: string | null
          name: string
          nearby?: Json | null
          nearby_business_centers?: Json
          nearby_condominium_ids?: string[]
          nearby_hospitals?: Json
          nearby_landmarks?: Json
          nearby_neighborhoods?: string[]
          nearby_restaurants?: Json
          nearby_schools?: Json
          nearby_services?: Json
          nearby_shopping_centers?: Json
          nearby_street_ids?: string[]
          nearby_supermarkets?: Json
          neighborhood?: string | null
          official_name?: string | null
          og_description?: string | null
          og_title?: string | null
          parking_information?: string | null
          postal_code_end?: string | null
          postal_code_start?: string | null
          public_transport_information?: string | null
          published_at?: string | null
          real_estate_profile?: string | null
          residential_profile?: string | null
          robots_follow?: boolean
          robots_index?: boolean
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          short_description?: string | null
          short_name?: string | null
          slug: string
          social_image?: string | null
          state?: string | null
          status?: string
          street_type?: string | null
          traffic_information?: string | null
          updated_at?: string
        }
        Update: {
          access_information?: string | null
          active?: boolean
          canonical_url?: string | null
          city?: string | null
          commercial_profile?: string | null
          created_at?: string
          created_by?: string | null
          cta_hidden?: boolean
          cta_id?: string | null
          description?: string | null
          faq?: Json
          featured?: boolean
          gallery_images?: Json
          h1?: string | null
          hero_image?: string | null
          hero_image_alt?: string | null
          history?: string | null
          id?: string
          latitude?: number | null
          longitude?: number | null
          manually_reviewed?: boolean
          map_embed?: string | null
          name?: string
          nearby?: Json | null
          nearby_business_centers?: Json
          nearby_condominium_ids?: string[]
          nearby_hospitals?: Json
          nearby_landmarks?: Json
          nearby_neighborhoods?: string[]
          nearby_restaurants?: Json
          nearby_schools?: Json
          nearby_services?: Json
          nearby_shopping_centers?: Json
          nearby_street_ids?: string[]
          nearby_supermarkets?: Json
          neighborhood?: string | null
          official_name?: string | null
          og_description?: string | null
          og_title?: string | null
          parking_information?: string | null
          postal_code_end?: string | null
          postal_code_start?: string | null
          public_transport_information?: string | null
          published_at?: string | null
          real_estate_profile?: string | null
          residential_profile?: string | null
          robots_follow?: boolean
          robots_index?: boolean
          seo_description?: string | null
          seo_keywords?: string | null
          seo_title?: string | null
          short_description?: string | null
          short_name?: string | null
          slug?: string
          social_image?: string | null
          state?: string | null
          status?: string
          street_type?: string | null
          traffic_information?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "streets_cta_id_fkey"
            columns: ["cta_id"]
            isOneToOne: false
            referencedRelation: "cta_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      univen_condo_aliases: {
        Row: {
          condominium_id: string | null
          created_at: string
          id: string
          ignored: boolean
          normalized_tag: string
          tag: string
          updated_at: string
          usage: string | null
        }
        Insert: {
          condominium_id?: string | null
          created_at?: string
          id?: string
          ignored?: boolean
          normalized_tag: string
          tag: string
          updated_at?: string
          usage?: string | null
        }
        Update: {
          condominium_id?: string | null
          created_at?: string
          id?: string
          ignored?: boolean
          normalized_tag?: string
          tag?: string
          updated_at?: string
          usage?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "univen_condo_aliases_condominium_id_fkey"
            columns: ["condominium_id"]
            isOneToOne: false
            referencedRelation: "condominiums"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      card_image:
        | {
            Args: { e: Database["public"]["Tables"]["editorial_pages"]["Row"] }
            Returns: string
          }
        | {
            Args: { s: Database["public"]["Tables"]["streets"]["Row"] }
            Returns: string
          }
      condo_num_norm: { Args: { t: string }; Returns: string }
      email_campaign_metrics: {
        Args: never
        Returns: {
          aberturas: number
          campaign_id: string
          cliques: number
          descadastros: number
          entregues: number
          enviados: number
          leads: number
          pendentes: number
          reclamacoes: number
          rejeicoes: number
        }[]
      }
      email_contact_merge: { Args: { p: Json }; Returns: string }
      email_contact_summary: {
        Args: never
        Returns: {
          status: string
          total: number
          validacao: string
        }[]
      }
      email_enqueue_campaign: { Args: { cid: string }; Returns: number }
      email_marketing_arm_queue: { Args: never; Returns: undefined }
      email_marketing_batch_commit: {
        Args: { bid: string; result: Json }
        Returns: undefined
      }
      email_marketing_confirm: {
        Args: { contact: string; ip: string }
        Returns: boolean
      }
      email_marketing_event: {
        Args: { eid: string; etime: string; etype: string; pid: string }
        Returns: boolean
      }
      email_marketing_lease: { Args: { owner_id: string }; Returns: boolean }
      email_marketing_optout: {
        Args: { campaign: string; contact: string }
        Returns: undefined
      }
      email_marketing_unify: { Args: never; Returns: number }
      email_register_internal_consent: {
        Args: { cid: string; reason: string }
        Returns: undefined
      }
      email_reserved_domain: { Args: { address: string }; Returns: boolean }
      fuzzy_eq: { Args: { a: string; b: string }; Returns: boolean }
      fuzzy_norm: { Args: { t: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      home_region_counts: { Args: never; Returns: Json }
      increment_property_view: {
        Args: { p_property_id: string }
        Returns: undefined
      }
      is_real_image: { Args: { u: string }; Returns: boolean }
      latest_property_photo: {
        Args: { _condo: string; _neighborhood: string; _street: string }
        Returns: string
      }
      match_property_streets: {
        Args: { p_property_id: string }
        Returns: undefined
      }
      missing_real_photos: {
        Args: never
        Returns: {
          detail: string
          id: string
          kind: string
          slug: string
          status: string
          title: string
        }[]
      }
      normalize_street_text: { Args: { txt: string }; Returns: string }
      property_condo_facets: {
        Args: {
          p_area_min?: number
          p_bedrooms?: number
          p_city?: string
          p_neighborhood?: string
          p_parking?: number
          p_price_max?: number
          p_price_min?: number
          p_purpose?: string
          p_type?: string
        }
        Returns: Json
      }
      property_is_blocked: { Args: { p_slug: string }; Returns: boolean }
      property_main_image: { Args: { p_images: Json }; Returns: string }
      property_search_facets: { Args: never; Returns: Json }
      search_norm: { Args: { t: string }; Returns: string }
      search_properties: {
        Args: {
          p_area_min?: number
          p_bedrooms?: number
          p_city?: string
          p_condo?: string
          p_condo_ids?: string[]
          p_limit?: number
          p_neighborhood?: string
          p_offset?: number
          p_parking?: number
          p_phrase?: string
          p_price_max?: number
          p_price_min?: number
          p_purpose?: string
          p_sort?: string
          p_tokens?: string[]
          p_type?: string
        }
        Returns: {
          area: number
          area_built: number
          area_total: number
          area_useful: number
          bedrooms: number
          card_image_url: string
          city: string
          condo_name: string
          id: string
          image: string
          internal_code: string
          neighborhood: string
          parking_total: number
          price_rent: number
          price_sale: number
          property_type: string
          purpose: string
          region: string
          slug: string
          suites: number
          title: string
          total: number
        }[]
      }
      set_property_block: {
        Args: { p_blocked: boolean; p_id: string }
        Returns: undefined
      }
      show_limit: { Args: never; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      street_guide_is_publishable: {
        Args: { g: Database["public"]["Tables"]["street_guides"]["Row"] }
        Returns: boolean
      }
      street_is_publishable: {
        Args: { g: Database["public"]["Tables"]["streets"]["Row"] }
        Returns: boolean
      }
      unaccent: { Args: { "": string }; Returns: string }
      upsert_lead: {
        Args: {
          p_created: string
          p_email: string
          p_id: string
          p_label: string
          p_name: string
          p_page: string
          p_payload: Json
          p_phone: string
          p_source: string
          p_summary: string
          p_table: string
        }
        Returns: undefined
      }
      wsrv_url: { Args: { p_url: string; p_w: number }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "editor" | "user" | "parceiro"
      street_guide_status: "draft" | "published" | "hidden"
      street_via_type:
        | "alameda"
        | "avenida"
        | "rua"
        | "regiao"
        | "calcada"
        | "centro"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "editor", "user", "parceiro"],
      street_guide_status: ["draft", "published", "hidden"],
      street_via_type: [
        "alameda",
        "avenida",
        "rua",
        "regiao",
        "calcada",
        "centro",
      ],
    },
  },
} as const
