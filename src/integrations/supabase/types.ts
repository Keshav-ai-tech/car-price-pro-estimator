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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      car_valuations: {
        Row: {
          accident_history: boolean
          additional_notes: string | null
          body_type: string
          car_make: string
          car_model: string
          car_trim: string | null
          car_variant: string | null
          challan_pending: boolean
          confidence_score: number | null
          created_at: string
          dents: boolean
          depreciation: number | null
          depreciation_percentage: number | null
          estimated_value: number | null
          fuel_type: string
          id: string
          insurance_type: string | null
          kilometers_driven: number
          manufacture_year: number
          market_demand: string | null
          mechanical_issues: boolean
          owner_number: number
          paint_work: boolean
          purchase_price: number | null
          registration_city: string
          registration_number: string
          registration_state: string
          service_records: boolean
          session_id: string | null
          transmission: string
          usage_type: string | null
          valuation_no: number
          value_range_max: number | null
          value_range_min: number | null
          vehicle_condition: string
        }
        Insert: {
          accident_history?: boolean
          additional_notes?: string | null
          body_type: string
          car_make: string
          car_model: string
          car_trim?: string | null
          car_variant?: string | null
          challan_pending?: boolean
          confidence_score?: number | null
          created_at?: string
          dents?: boolean
          depreciation?: number | null
          depreciation_percentage?: number | null
          estimated_value?: number | null
          fuel_type: string
          id?: string
          insurance_type?: string | null
          kilometers_driven: number
          manufacture_year: number
          market_demand?: string | null
          mechanical_issues?: boolean
          owner_number: number
          paint_work?: boolean
          purchase_price?: number | null
          registration_city: string
          registration_number: string
          registration_state: string
          service_records?: boolean
          session_id?: string | null
          transmission: string
          usage_type?: string | null
          valuation_no?: number
          value_range_max?: number | null
          value_range_min?: number | null
          vehicle_condition: string
        }
        Update: {
          accident_history?: boolean
          additional_notes?: string | null
          body_type?: string
          car_make?: string
          car_model?: string
          car_trim?: string | null
          car_variant?: string | null
          challan_pending?: boolean
          confidence_score?: number | null
          created_at?: string
          dents?: boolean
          depreciation?: number | null
          depreciation_percentage?: number | null
          estimated_value?: number | null
          fuel_type?: string
          id?: string
          insurance_type?: string | null
          kilometers_driven?: number
          manufacture_year?: number
          market_demand?: string | null
          mechanical_issues?: boolean
          owner_number?: number
          paint_work?: boolean
          purchase_price?: number | null
          registration_city?: string
          registration_number?: string
          registration_state?: string
          service_records?: boolean
          session_id?: string | null
          transmission?: string
          usage_type?: string | null
          valuation_no?: number
          value_range_max?: number | null
          value_range_min?: number | null
          vehicle_condition?: string
        }
        Relationships: []
      }
      contact_messages: {
        Row: {
          created_at: string
          email: string
          id: string
          message: string
          name: string
          phone: string | null
          status: string
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          phone?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          phone?: string | null
          status?: string
        }
        Relationships: []
      }
      lead_submissions: {
        Row: {
          contact_method: string
          created_at: string
          email: string | null
          id: string
          name: string | null
          phone: string | null
          status: string
          valuation_id: string | null
        }
        Insert: {
          contact_method: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          status?: string
          valuation_id?: string | null
        }
        Update: {
          contact_method?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string | null
          phone?: string | null
          status?: string
          valuation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "lead_submissions_valuation_id_fkey"
            columns: ["valuation_id"]
            isOneToOne: false
            referencedRelation: "car_valuations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
